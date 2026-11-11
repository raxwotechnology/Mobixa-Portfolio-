import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { NextRequest, NextResponse } from "next/server";
import { connectDb } from "./db";
import { Admin } from "@/models/Admin";
import { SESSION_COOKIE, SESSION_SECONDS, verifySession } from "./jwt";
import { ApiError } from "./api";

export interface CurrentAdmin {
  id: string;
  email: string;
  name: string;
}

/** Reads the session cookie, then confirms the account still exists, is active and the token is current. */
export async function getCurrentAdmin(): Promise<CurrentAdmin | null> {
  const token = cookies().get(SESSION_COOKIE)?.value;
  const session = await verifySession(token);
  if (!session) return null;
  try {
    await connectDb();
    const admin = await Admin.findById(session.sub).lean();
    if (!admin || !admin.isActive || admin.tokenVersion !== session.tv) return null;
    return { id: String(admin._id), email: admin.email, name: admin.name };
  } catch {
    return null;
  }
}

/** For server-rendered admin pages: redirects to the login page when not signed in. */
export async function requireAdminPage(): Promise<CurrentAdmin> {
  const admin = await getCurrentAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

/** Blocks cross-site requests: state-changing calls must come from this site's own pages. */
export function assertSameOrigin(req: NextRequest) {
  if (req.method === "GET" || req.method === "HEAD") return;
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!origin || !host) throw new ApiError(403, "Cross-site request blocked");
  let originHost = "";
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new ApiError(403, "Cross-site request blocked");
  }
  if (originHost !== host) throw new ApiError(403, "Cross-site request blocked");
}

/** For admin API routes. Throws a 401 or 403 ApiError when the request is not allowed. */
export async function requireAdminApi(req: NextRequest): Promise<CurrentAdmin> {
  assertSameOrigin(req);
  const admin = await getCurrentAdmin();
  if (!admin) throw new ApiError(401, "Please sign in again");
  return admin;
}

export function setSessionCookie(res: NextResponse, token: string) {
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export function clearSessionCookie(res: NextResponse) {
  res.cookies.set(SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}
