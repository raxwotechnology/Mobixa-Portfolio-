import { listActivity } from "@/lib/admin-data";
import { ActivityView } from "@/components/admin/ActivityView";

export const dynamic = "force-dynamic";

export default async function ActivityPage() {
  return <ActivityView initial={await listActivity(200)} />;
}
