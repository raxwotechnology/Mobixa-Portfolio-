import { useApi } from "@/hooks/useApi";
import { MediaManager } from "@/components/admin/MediaManager";
import { Spinner } from "@/components/admin/ui";

export default function MediaPage() {
  const { data, error } = useApi("/api/admin/media");
  if (error)
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  if (!data) return <Spinner />;
  return <MediaManager initialMedia={data.media} categories={data.categories} />;
}
