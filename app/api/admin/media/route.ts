import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { ApiError, isObjectId, parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toMediaDTO } from "@/lib/dto";
import { mediaCreateSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { categoryNameMap, listMedia } from "@/lib/admin-data";
import { verifyAsset, videoPoster } from "@/lib/cloudinary";
import { parseVideoUrl, youtubeThumb } from "@/lib/media-utils";
import { Category } from "@/models/Category";
import { Media } from "@/models/Media";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdminApi(req);
  return NextResponse.json({ media: await listMedia() });
});

async function vimeoThumbnail(url: string): Promise<string> {
  try {
    const res = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(url)}`, {
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return "";
    const data = (await res.json()) as { thumbnail_url?: string };
    return data.thumbnail_url?.startsWith("https://") ? data.thumbnail_url : "";
  } catch {
    return "";
  }
}

export const POST = route(async (req) => {
  const admin = await requireAdminApi(req);
  const body = await parseBody(req, mediaCreateSchema);
  await connectDb();

  if (body.categoryId) {
    if (!isObjectId(body.categoryId) || !(await Category.exists({ _id: body.categoryId }))) {
      throw new ApiError(400, "Choose an existing category");
    }
  }

  const last = await Media.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
  const displayOrder = (last?.displayOrder ?? -1) + 1;

  let doc;
  if (body.kind === "cloud") {
    if (body.status === "published" && body.resourceType === "image" && !body.altText.trim()) {
      throw new ApiError(400, "Add alt text before publishing this image");
    }
    const asset = await verifyAsset(body.publicId, body.resourceType);
    doc = await Media.create({
      title: body.title,
      caption: body.caption,
      altText: body.altText,
      type: body.resourceType,
      source: "cloudinary",
      url: asset.url,
      publicId: body.publicId,
      thumbnailUrl: body.resourceType === "video" ? videoPoster(body.publicId) : asset.url,
      bytes: asset.bytes,
      categoryId: body.categoryId,
      status: body.status,
      displayOrder,
    });
  } else {
    const parsed = parseVideoUrl(body.url);
    if (!parsed) throw new ApiError(400, "Only YouTube and Vimeo links are supported");
    const thumbnailUrl =
      body.thumbnailUrl ||
      (parsed.source === "youtube" ? youtubeThumb(parsed.externalId) : await vimeoThumbnail(body.url));
    doc = await Media.create({
      title: body.title,
      caption: body.caption,
      type: "video",
      source: parsed.source,
      url: body.url,
      externalId: parsed.externalId,
      thumbnailUrl,
      categoryId: body.categoryId,
      status: body.status,
      displayOrder,
    });
  }

  await logActivity(admin.email, "media-created", "media", String(doc._id), `${doc.type}: ${doc.title}`);
  revalidatePath("/");
  const dto = toMediaDTO(doc.toObject(), await categoryNameMap());
  return NextResponse.json({ media: dto }, { status: 201 });
});
