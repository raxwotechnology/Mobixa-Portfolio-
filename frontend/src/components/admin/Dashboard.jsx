import { Link } from "react-router-dom";
import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";
import { Card, PageHeader } from "./ui";
function Counter({ to }) {
  const v = useMotionValue(0);
  const rounded = useTransform(v, (n) => Math.round(n));
  useEffect(() => {
    const c = animate(v, to, { duration: 0.9, ease: "easeOut" });
    return () => c.stop();
  }, [to, v]);
  return <motion.span>{rounded}</motion.span>;
}
export function relTime(iso) {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return new Date(iso).toLocaleDateString();
}
export function Dashboard({ stats, activity }) {
  const tiles = [
    { label: "Published", value: stats.published, tone: "text-emerald-600" },
    { label: "Drafts", value: stats.drafts, tone: "text-amber-600" },
    { label: "Hidden", value: stats.hidden, tone: "text-stone-500" },
    { label: "Videos", value: stats.videos, tone: "text-brand-dark" },
    { label: "Categories", value: stats.categories, tone: "text-violet-600" },
    {
      label: "Images missing alt text",
      value: stats.missingAlt,
      tone: stats.missingAlt ? "text-red-600" : "text-stone-500",
    },
  ];
  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Manage the media and content shown on your portfolio."
        action={
          <Link to="/admin/media" className="btn-admin">
            Add media
          </Link>
        }
      />

      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {tiles.map((t, i) => (
          <motion.div
            key={t.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            whileHover={{ y: -3 }}
            className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm"
          >
            <p className={`font-display text-4xl font-bold ${t.tone}`}>
              <Counter to={t.value} />
            </p>
            <p className="mt-1 text-sm text-stone-600">{t.label}</p>
          </motion.div>
        ))}
      </div>

      <Card
        title="Recent activity"
        action={
          <Link to="/admin/activity" className="text-sm font-medium text-brand-dark hover:underline">
            View all
          </Link>
        }
      >
        {activity.length === 0 ? (
          <p className="text-stone-500">Nothing yet.</p>
        ) : (
          <ul className="divide-y divide-stone-100">
            {activity.map((a) => (
              <li key={a.id} className="flex items-center justify-between gap-4 py-3 text-sm">
                <span className="min-w-0 truncate">
                  <span className="font-medium">{a.action}</span>
                  {a.detail && <span className="text-stone-500"> — {a.detail}</span>}
                </span>
                <span className="shrink-0 text-stone-500">{relTime(a.createdAt)}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
