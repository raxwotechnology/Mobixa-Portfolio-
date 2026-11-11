import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toProjectDTO } from "@/lib/dto";
import { projectSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { getProjectForEdit } from "@/lib/admin-data";
import { Project } from "@/models/Project";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdminApi(req);
  return NextResponse.json({ project: await getProjectForEdit() });
});

export const PATCH = route(async (req) => {
  const admin = await requireAdminApi(req);
  const data = await parseBody(req, projectSchema);
  await connectDb();
  const saved = await Project.findOneAndUpdate(
    { slug: "mobixa" },
    { $set: data, $setOnInsert: { slug: "mobixa" } },
    { upsert: true, new: true, runValidators: true }
  ).lean();
  await logActivity(admin.email, "project-updated", "project", "mobixa");
  revalidatePath("/");
  return NextResponse.json({ project: toProjectDTO(saved) });
});
