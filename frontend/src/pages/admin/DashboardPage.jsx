import { useApi } from "@/hooks/useApi";
import { Dashboard } from "@/components/admin/Dashboard";
import { ErrorNote, Loading } from "@/components/admin/ui";

export default function DashboardPage() {
  const home = useApi("/api/portfolio");
  const log = useApi("/api/admin/dashboard");
  const error = home.error || log.error;
  if (error) return <ErrorNote>{error}</ErrorNote>;
  if (!home.data || !log.data) return <Loading />;
  return <Dashboard items={home.data.items} content={home.data.content ?? {}} activity={log.data.activity} />;
}
