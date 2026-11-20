import { useApi } from "@/hooks/useApi";
import { Dashboard } from "@/components/admin/Dashboard";
import { Spinner } from "@/components/admin/ui";

export default function DashboardPage() {
  const { data, error } = useApi("/api/admin/dashboard");
  if (error)
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  if (!data) return <Spinner />;
  return <Dashboard stats={data.stats} activity={data.activity} />;
}
