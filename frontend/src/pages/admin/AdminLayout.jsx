/**
 * Copyright (c) 2026 Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara. All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useApi } from "@/hooks/useApi";
import { AdminShell } from "@/components/admin/AdminShell";
import { Loading } from "@/components/admin/ui";

// The gate for every admin page: asks the API who is signed in, otherwise sends you to the login page.
export default function AdminLayout() {
  const { data } = useApi("/api/auth/me");
  useEffect(() => {
    document.title = "Mobixa Admin";
  }, []);

  if (!data) return <Loading />;
  if (!data.admin) return <Navigate to="/admin/login" replace />;
  return (
    <AdminShell email={data.admin.email} name={data.admin.name}>
      <Outlet context={{ admin: data.admin }} />
    </AdminShell>
  );
}
