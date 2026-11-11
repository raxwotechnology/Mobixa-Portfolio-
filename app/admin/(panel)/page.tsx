import { getStats, listActivity } from "@/lib/admin-data";
import { cloudinaryReady } from "@/lib/cloudinary";
import { Dashboard } from "@/components/admin/Dashboard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [stats, activity] = await Promise.all([getStats(), listActivity(8)]);
  return <Dashboard stats={stats} activity={activity} cloudinaryOk={cloudinaryReady()} />;
}
