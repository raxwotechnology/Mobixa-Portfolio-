import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toSettingsDTO } from "@/lib/dto";
import { settingsSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { getSettingsForEdit } from "@/lib/admin-data";
import { Settings } from "@/models/Settings";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdminApi(req);
  return NextResponse.json({ settings: await getSettingsForEdit() });
});

export const PATCH = route(async (req) => {
  const admin = await requireAdminApi(req);
  const data = await parseBody(req, settingsSchema);
  await connectDb();
  const saved = await Settings.findOneAndUpdate(
    { key: "main" },
    { $set: data, $setOnInsert: { key: "main" } },
    { upsert: true, new: true, runValidators: true }
  ).lean();
  await logActivity(admin.email, "settings-updated", "settings", "main");
  revalidatePath("/");
  return NextResponse.json({ settings: toSettingsDTO(saved) });
});
