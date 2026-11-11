import { getProjectForEdit } from "@/lib/admin-data";
import { ProjectEditor } from "@/components/admin/ProjectEditor";

export const dynamic = "force-dynamic";

export default async function ProjectPage() {
  return <ProjectEditor initial={await getProjectForEdit()} />;
}
