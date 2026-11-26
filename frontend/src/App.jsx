import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Providers } from "@/components/Providers";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ToastProvider } from "@/components/admin/Toast";
import HomePage from "@/pages/HomePage";
import PortfolioAdminPage from "@/pages/admin/PortfolioAdminPage";
import Portfolio from "@/components/mobixa/Portfolio";
import LoginPage from "@/pages/admin/LoginPage";
import AdminLayout from "@/pages/admin/AdminLayout";
import DashboardPage from "@/pages/admin/DashboardPage";
import MediaPage from "@/pages/admin/MediaPage";
import CategoriesPage from "@/pages/admin/CategoriesPage";
import ProjectPage from "@/pages/admin/ProjectPage";
import SettingsPage from "@/pages/admin/SettingsPage";
import ActivityPage from "@/pages/admin/ActivityPage";
import PreviewPage from "@/pages/admin/PreviewPage";

// Wraps every /admin page: its own look and toast messages.
function AdminRoot({ children }) {
  return (
    <div className="admin-root min-h-screen bg-slate-50 text-slate-900">
      <ToastProvider>{children}</ToastProvider>
    </div>
  );
}

export default function App() {
  // The new portfolio is light-only, so the dark/light toggle is hidden there.
  const isPortfolio = useLocation().pathname === "/";
  return (
    <Providers>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/case-study" element={<HomePage />} />
        <Route
          path="/admin/login"
          element={
            <AdminRoot>
              <LoginPage />
            </AdminRoot>
          }
        />
        <Route
          path="/admin"
          element={
            <AdminRoot>
              <AdminLayout />
            </AdminRoot>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="portfolio" element={<PortfolioAdminPage />} />
          <Route path="media" element={<MediaPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route path="project" element={<ProjectPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="activity" element={<ActivityPage />} />
          <Route path="preview" element={<PreviewPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      {!isPortfolio && <ThemeToggle />}
    </Providers>
  );
}
