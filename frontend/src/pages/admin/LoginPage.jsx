import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useApi } from "@/hooks/useApi";
import { LoginForm } from "@/components/admin/LoginForm";

export default function LoginPage() {
  const { data } = useApi("/api/auth/me");
  useEffect(() => {
    document.title = "Admin — Mobixa Portfolio";
  }, []);

  if (!data) return null;
  if (data.admin) return <Navigate to="/admin" replace />;
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <LoginForm dbReady={data.dbReady} />
    </main>
  );
}
