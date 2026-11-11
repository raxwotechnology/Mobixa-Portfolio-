import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { assertSameOrigin, clearSessionCookie, getCurrentAdmin } from "@/lib/auth";
import { logActivity } from "@/lib/activity";

export const dynamic = "force-dynamic";

export const POST = route(async (req) => {
  assertSameOrigin(req);
  const admin = await getCurrentAdmin();
  if (admin) await logActivity(admin.email, "logout", "admin", admin.id);
  const res = NextResponse.json({ ok: true });
  clearSessionCookie(res);
  return res;
});
