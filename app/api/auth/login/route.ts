import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ApiError, clientKey, parseBody, route } from "@/lib/api";
import { assertSameOrigin, setSessionCookie } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { signSession } from "@/lib/jwt";
import { loginSchema } from "@/lib/validators";
import { clearLoginFailures, loginBlockedFor, recordLoginFailure } from "@/lib/rateLimit";
import { logActivity } from "@/lib/activity";
import { Admin } from "@/models/Admin";

export const dynamic = "force-dynamic";

// Compared against when the email is unknown, so response time does not reveal which emails exist.
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

export const POST = route(async (req) => {
  assertSameOrigin(req);
  const { email, password } = await parseBody(req, loginSchema);
  await connectDb();

  const key = clientKey(req);
  const wait = await loginBlockedFor(key);
  if (wait) {
    throw new ApiError(429, `Too many failed attempts. Try again in ${Math.ceil(wait / 60)} minutes.`);
  }

  const admin = await Admin.findOne({ email });
  const valid = await bcrypt.compare(password, admin?.passwordHash ?? DUMMY_HASH);
  if (!admin || !admin.isActive || !valid) {
    const nowBlocked = await recordLoginFailure(key);
    await logActivity(email, "login-failed", "admin", "", nowBlocked ? "Client blocked after repeated failures" : "");
    throw new ApiError(
      nowBlocked ? 429 : 401,
      nowBlocked ? "Too many failed attempts. Sign-in is paused for 15 minutes." : "Incorrect email or password"
    );
  }

  await clearLoginFailures(key);
  const token = await signSession({ sub: String(admin._id), email: admin.email, tv: admin.tokenVersion });
  await logActivity(admin.email, "login", "admin", String(admin._id));
  const res = NextResponse.json({ ok: true });
  setSessionCookie(res, token);
  return res;
});
