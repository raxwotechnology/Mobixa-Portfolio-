import { redirect } from "next/navigation";
import { getCurrentAdmin } from "@/lib/auth";
import { hasDb } from "@/lib/db";
import { LoginForm } from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const dbReady = hasDb();
  if (dbReady && (await getCurrentAdmin())) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <LoginForm dbReady={dbReady} />
    </main>
  );
}
