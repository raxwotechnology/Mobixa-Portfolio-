/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useApi } from "@/hooks/useApi";
import { ActivityView } from "@/components/admin/ActivityView";
import { ErrorNote, Loading } from "@/components/admin/ui";

export default function ActivityPage() {
  const { data, error } = useApi("/api/admin/activity-logs");
  if (error) return <ErrorNote>{error}</ErrorNote>;
  if (!data) return <Loading />;
  return <ActivityView initial={data.activity} />;
}
