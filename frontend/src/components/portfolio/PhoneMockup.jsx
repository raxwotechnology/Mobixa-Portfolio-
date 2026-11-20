import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { optimizeImage } from "@/lib/media-utils";

// Drawn screens, used until real photos are uploaded from the admin panel.
const SCREENS = [
  { title: "Home", hue: "from-emerald-400/40 to-cyan-400/10", rows: ["w-3/5", "w-2/5"] },
  { title: "Products", hue: "from-cyan-400/40 to-emerald-400/10", rows: ["w-1/2", "w-4/5"] },
  { title: "Cart", hue: "from-teal-400/40 to-sky-400/10", rows: ["w-2/3", "w-1/3"] },
];

function DrawnScreen({ s }) {
  return (
    <div className="flex h-full flex-col gap-2.5 bg-ink-900 p-3 pt-8">
      <div className="flex items-center justify-between">
        <span className="h-2 w-12 rounded bg-mist-100/40" />
        <span className="h-4 w-4 rounded-full bg-brand" />
      </div>
      <div className={`flex flex-1 flex-col justify-end gap-2 rounded-xl bg-gradient-to-br ${s.hue} p-3`}>
        <span className="font-mono text-[9px] uppercase tracking-widest text-brand-soft">{s.title}</span>
        {s.rows.map((w) => (
          <span key={w} className={`h-2 rounded bg-mist-100/50 ${w}`} />
        ))}
        <span className="mt-1 h-5 w-16 rounded-md bg-brand" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="aspect-square rounded-lg border border-ink-700 bg-ink-800" />
        ))}
      </div>
    </div>
  );
}

export function PhoneMockup({ media = [] }) {
  const shots = media
    .filter((m) => m.type === "image")
    .slice(0, 4)
    .map((m) => ({ src: optimizeImage(m.thumbnailUrl || m.url, 600), alt: m.altText || m.title || "" }));
  const count = shots.length || SCREENS.length;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % count), 3200);
    return () => clearInterval(t);
  }, [count]);

  return (
    <div className="animate-float">
      <div className="relative aspect-[9/19] w-full rounded-[2rem] border-[3px] border-ink-600 bg-ink-950 p-[5px] shadow-[0_30px_80px_-20px_rgba(16,185,129,0.55)] sm:rounded-[2.4rem]">
        <span className="absolute left-1/2 top-2.5 z-10 h-[5px] w-1/4 -translate-x-1/2 rounded-full bg-ink-700" aria-hidden="true" />
        <div className="relative h-full overflow-hidden rounded-[1.6rem] bg-ink-800 sm:rounded-[2rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {shots.length ? (
                <img src={shots[i].src} alt={shots[i].alt} className="h-full w-full object-cover object-top" loading="lazy" decoding="async" />
              ) : (
                <DrawnScreen s={SCREENS[i]} />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
