import { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { useApi } from "@/hooks/useApi";
import { LoginForm } from "@/components/admin/LoginForm";
import { Loading } from "@/components/admin/ui";

export default function LoginPage() {
  const { data } = useApi("/api/auth/me");
  useEffect(() => {
    document.title = "Sign in — Mobixa Admin";
  }, []);

  if (!data) return <Loading />;
  if (data.admin) return <Navigate to="/admin" replace />;
  return <LoginForm dbReady={data.dbReady} />;
}
