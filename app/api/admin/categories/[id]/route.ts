import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ApiError, isObjectId, parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toCategoryDTO } from "@/lib/dto";
import { categoryUpdateSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { Category } from "@/models/Category";
import { Media } from "@/models/Media";

export const dynamic = "force-dynamic";

export const PATCH = route(async (req, { params }) => {
  const admin = await requireAdminApi(req);
  if (!isObjectId(params.id)) throw new ApiError(404, "Category not found");
  const patch = await parseBody(req, categoryUpdateSchema);
  await connectDb();
  const cat = await Category.findById(params.id);
  if (!cat) throw new ApiError(404, "Category not found");
  if (patch.name !== undefined) cat.name = patch.name;
  if (patch.isVisible !== undefined) cat.isVisible = patch.isVisible;
  await cat.save();
  await logActivity(admin.email, "category-updated", "category", params.id, cat.name);
  revalidatePath("/");
  return NextResponse.json({ category: toCategoryDTO(cat.toObject()) });
});

export const DELETE = route(async (req, { params }) => {
  const admin = await requireAdminApi(req);
  if (!isObjectId(params.id)) throw new ApiError(404, "Category not found");
  await connectDb();
  const cat = await Category.findById(params.id);
  if (!cat) throw new ApiError(404, "Category not found");
  const used = await Media.countDocuments({ categoryId: cat._id });
  if (used > 0) {
    throw new ApiError(409, `${used} media item${used === 1 ? " uses" : "s use"} this category. Move them first.`);
  }
  await cat.deleteOne();
  await logActivity(admin.email, "category-deleted", "category", params.id, cat.name);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
});
