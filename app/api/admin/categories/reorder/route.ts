import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ApiError, isObjectId, parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { reorderSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { Category } from "@/models/Category";

export const dynamic = "force-dynamic";

export const PATCH = route(async (req) => {
  const admin = await requireAdminApi(req);
  const { ids } = await parseBody(req, reorderSchema);
  if (!ids.every(isObjectId)) throw new ApiError(400, "Invalid category id");
  await connectDb();
  await Category.bulkWrite(ids.map((id, index) => ({ updateOne: { filter: { _id: id }, update: { displayOrder: index } } })));
  await logActivity(admin.email, "category-reordered", "category");
  revalidatePath("/");
  return NextResponse.json({ ok: true });
});
