import { useApi } from "@/hooks/useApi";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { Spinner } from "@/components/admin/ui";

export default function ProjectPage() {
  const { data, error } = useApi("/api/admin/projects/mobixa");
  if (error)
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  if (!data) return <Spinner />;
  return <ProjectEditor initial={data.project} />;
}
