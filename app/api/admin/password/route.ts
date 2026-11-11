import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { ApiError, parseBody, route } from "@/lib/api";
import { requireAdminApi, setSessionCookie } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { signSession } from "@/lib/jwt";
import { passwordSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { Admin } from "@/models/Admin";

export const dynamic = "force-dynamic";

export const POST = route(async (req) => {
  const me = await requireAdminApi(req);
  const { currentPassword, newPassword } = await parseBody(req, passwordSchema);
  await connectDb();
  const admin = await Admin.findById(me.id);
  if (!admin) throw new ApiError(401, "Please sign in again");
  if (!(await bcrypt.compare(currentPassword, admin.passwordHash))) {
    throw new ApiError(400, "Current password is incorrect");
  }
  if (currentPassword === newPassword) throw new ApiError(400, "Choose a password you have not used before");

  admin.passwordHash = await bcrypt.hash(newPassword, 12);
  admin.tokenVersion += 1; // signs out every other session
  await admin.save();
  await logActivity(me.email, "password-changed", "admin", me.id);

  const res = NextResponse.json({ ok: true });
  setSessionCookie(res, await signSession({ sub: me.id, email: me.email, tv: admin.tokenVersion }));
  return res;
});
