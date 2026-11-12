import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useApi } from "@/hooks/useApi";
import { AdminShell } from "@/components/admin/AdminShell";

// The gate for every admin page: asks the API who is signed in, otherwise sends you to the login page.
export default function AdminLayout() {
  const { data } = useApi("/api/auth/me");
  useEffect(() => {
    document.title = "Admin — Mobixa Portfolio";
  }, []);

  if (!data) return null;
  if (!data.admin) return <Navigate to="/admin/login" replace />;
  return (
    <AdminShell email={data.admin.email} name={data.admin.name}>
      <Outlet />
    </AdminShell>
  );
}
