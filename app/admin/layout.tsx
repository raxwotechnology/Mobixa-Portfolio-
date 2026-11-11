import type { Metadata } from "next";
import { ToastProvider } from "@/components/admin/Toast";

export const metadata: Metadata = {
  title: "Admin — Mobixa Portfolio",
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-root min-h-screen bg-slate-50 text-slate-900">
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}
