import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { listActivity } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdminApi(req);
  return NextResponse.json({ activity: await listActivity(200) });
});
