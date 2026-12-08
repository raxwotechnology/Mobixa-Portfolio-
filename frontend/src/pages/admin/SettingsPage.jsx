/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useApi } from "@/hooks/useApi";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { ErrorNote, Loading } from "@/components/admin/ui";

export default function SettingsPage() {
  const { data, error } = useApi("/api/admin/settings");
  if (error) return <ErrorNote>{error}</ErrorNote>;
  if (!data) return <Loading />;
  return <SettingsForm initial={data.settings} />;
}
