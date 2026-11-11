import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ApiError, isObjectId, parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toMediaDTO } from "@/lib/dto";
import { mediaUpdateSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { categoryNameMap } from "@/lib/admin-data";
import { destroyAsset } from "@/lib/cloudinary";
import { Category } from "@/models/Category";
import { Media } from "@/models/Media";

export const dynamic = "force-dynamic";

export const PATCH = route(async (req, { params }) => {
  const admin = await requireAdminApi(req);
  if (!isObjectId(params.id)) throw new ApiError(404, "Media not found");
  const patch = await parseBody(req, mediaUpdateSchema);
  await connectDb();

  const media = await Media.findById(params.id);
  if (!media) throw new ApiError(404, "Media not found");

  const nextStatus = patch.status ?? media.status;
  const nextAlt = patch.altText ?? media.altText;
  if (nextStatus === "published" && media.type === "image" && !nextAlt.trim()) {
    throw new ApiError(400, "Add alt text before publishing this image");
  }
  if (patch.categoryId !== undefined && patch.categoryId !== null) {
    if (!isObjectId(patch.categoryId) || !(await Category.exists({ _id: patch.categoryId }))) {
      throw new ApiError(400, "Choose an existing category");
    }
  }

  if (patch.title !== undefined) media.title = patch.title;
  if (patch.caption !== undefined) media.caption = patch.caption;
  if (patch.altText !== undefined) media.altText = patch.altText;
  if (patch.status !== undefined) media.status = patch.status;
  if (patch.categoryId !== undefined) {
    media.categoryId = patch.categoryId ? (patch.categoryId as unknown as typeof media.categoryId) : null;
  }
  if (patch.thumbnailUrl !== undefined && media.type === "video" && patch.thumbnailUrl) {
    media.thumbnailUrl = patch.thumbnailUrl;
  }
  if (patch.isFeatured !== undefined) {
    if (patch.isFeatured) await Media.updateMany({ _id: { $ne: media._id } }, { isFeatured: false });
    media.isFeatured = patch.isFeatured;
  }
  await media.save();

  const action = patch.status && patch.status !== "draft" ? `media-${patch.status}` : "media-updated";
  await logActivity(admin.email, action, "media", params.id, media.title);
  revalidatePath("/");
  return NextResponse.json({ media: toMediaDTO(media.toObject(), await categoryNameMap()) });
});

export const DELETE = route(async (req, { params }) => {
  const admin = await requireAdminApi(req);
  if (!isObjectId(params.id)) throw new ApiError(404, "Media not found");
  await connectDb();
  const media = await Media.findById(params.id);
  if (!media) throw new ApiError(404, "Media not found");

  // Remove the stored file first. Two attempts; if both fail the record is still removed
  // (so it disappears from the site) and the leftover file is logged for manual cleanup.
  let cleanupFailed = false;
  if (media.source === "cloudinary" && media.publicId) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        await destroyAsset(media.publicId, media.type);
        cleanupFailed = false;
        break;
      } catch {
        cleanupFailed = true;
      }
    }
  }

  await media.deleteOne();
  await logActivity(
    admin.email,
    "media-deleted",
    "media",
    params.id,
    cleanupFailed ? `${media.title} (Cloudinary file not removed: ${media.publicId})` : media.title
  );
  revalidatePath("/");
  return NextResponse.json({ ok: true, cleanupFailed });
});
