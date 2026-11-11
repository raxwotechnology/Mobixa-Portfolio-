import { listCategories, listMedia } from "@/lib/admin-data";
import { cloudinaryReady } from "@/lib/cloudinary";
import { MediaManager } from "@/components/admin/MediaManager";

export const dynamic = "force-dynamic";

export default async function MediaPage() {
  const [media, categories] = await Promise.all([listMedia(), listCategories()]);
  return <MediaManager initialMedia={media} categories={categories} cloudinaryOk={cloudinaryReady()} />;
}
