import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { optimizeImage } from "@/lib/media-utils";
import { PlaceholderShot } from "./PlaceholderShot";
const EASE = [0.22, 1, 0.36, 1];
function Title({ text }) {
  return (
    <h1
      aria-label={text}
      className="font-display text-6xl font-bold leading-[1] tracking-tight sm:text-7xl lg:text-[88px]"
    >
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={`${ch}-${i}`}
          aria-hidden="true"
          className="inline-block"
          initial={{ opacity: 0, y: 40, rotateX: -60 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: EASE }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </h1>
  );
}
function HeroVisual({ featured }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 130, damping: 16 });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 130, damping: 16 });
  const src = featured?.thumbnailUrl || (featured?.type === "image" ? featured.url : "");
  return (
    <div
      className="relative mx-auto w-full max-w-[560px] [perspective:1200px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="absolute -inset-6 rounded-[32px] bg-brand/20 blur-3xl" aria-hidden="true" />
      <div className="animate-float">
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: EASE }}
          className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 shadow-[0_40px_120px_-30px_rgba(76,141,255,0.55)]"
        >
          {src ? (
            <img
              src={optimizeImage(src, 1200)}
              alt={featured?.altText || featured?.title || "Featured screenshot"}
              className="h-full w-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
          ) : (
            <PlaceholderShot />
          )}
          {featured?.type === "video" && (
            <a
              href="#gallery"
              aria-label={`Watch ${featured.title} in the gallery`}
              className="absolute inset-0 flex items-center justify-center bg-ink-950/40"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-[#05101F] shadow-xl">
                <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
            </a>
          )}
        </motion.div>
      </div>

      {/* Floating badges */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.6 }}
        className="absolute -left-3 top-10 hidden rounded-xl border border-ink-600 bg-ink-900/90 px-3.5 py-2 text-[13px] font-medium shadow-xl backdrop-blur sm:block"
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-emerald-400" />
        Responsive
      </motion.div>
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        className="absolute -right-3 bottom-12 hidden rounded-xl border border-ink-600 bg-ink-900/90 px-3.5 py-2 text-[13px] font-medium shadow-xl backdrop-blur sm:block"
      >
        <span className="mr-2 inline-block h-2 w-2 rounded-full bg-brand" />
        Full-stack build
      </motion.div>
    </div>
  );
}
export function Hero({ project, featured }) {
  const techLine = project.technologies
    .slice(0, 5)
    .map((t) => t.name)
    .join(" · ");
  return (
    <section id="top" className="relative overflow-hidden pt-[72px]">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] animate-orb rounded-full bg-brand/25 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-40 h-[360px] w-[360px] animate-orb rounded-full bg-cyan-400/15 blur-[110px] [animation-delay:-6s]"
        aria-hidden="true"
      />

      <div className="container-page relative grid items-center gap-14 pb-24 pt-16 lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-24">
        <div className="flex min-w-0 flex-col items-start gap-6">
          {project.eyebrow && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-ink-600 bg-ink-900/70 px-3.5 py-1.5 text-[13px] text-mist-400 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {project.eyebrow}
            </motion.span>
          )}

          <Title text={project.title} />

          {project.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="text-gradient animate-shimmer font-display text-2xl sm:text-[28px]"
            >
              {project.subtitle}
            </motion.p>
          )}

          {project.summary && (
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.85 }}
              className="max-w-[540px] text-lg text-mist-400"
            >
              {project.summary}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-wrap gap-3 pt-2"
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group"
              >
                View live website
                <svg
                  aria-hidden="true"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            )}
            <a href="#overview" className="btn-ghost">
              Explore project
            </a>
          </motion.div>

          {techLine && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="text-sm text-mist-400"
            >
              {techLine}
            </motion.p>
          )}
        </div>

        <HeroVisual featured={featured} />
      </div>

      <motion.a
        href="#overview"
        aria-label="Scroll to overview"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-ink-600 p-1.5">
          <motion.span
            className="h-2 w-1 rounded bg-mist-400"
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </span>
      </motion.a>
    </section>
  );
}
