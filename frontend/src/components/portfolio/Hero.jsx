import { motion } from "framer-motion";
import { optimizeImage } from "@/lib/media-utils";
import { PlaceholderShot } from "./PlaceholderShot";
const EASE = [0.22, 1, 0.36, 1];
const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});
export function Hero({ project, featured }) {
  const src = featured?.thumbnailUrl || (featured?.type === "image" ? featured.url : "");
  const tech = project.technologies.slice(0, 6).map((t) => t.name);
  return (
    <section id="top" className="pt-[72px]">
      <div className="container-page pb-10 pt-14 sm:pt-20">
        <motion.div {...rise(0)} className="flex items-center justify-between font-mono text-[12px] uppercase tracking-[0.18em] text-mist-400">
          <span>{project.eyebrow || "Case study"}</span>
          <span>{new Date().getFullYear()}</span>
        </motion.div>

        <motion.h1
          {...rise(0.1)}
          className="mt-8 font-display text-[clamp(72px,17vw,240px)] font-medium leading-[0.85] tracking-[-0.04em]"
        >
          {project.title}
          <span className="text-brand">.</span>
        </motion.h1>

        <div className="mt-12 grid gap-10 border-t border-mist-100/80 pt-6 lg:grid-cols-2">
          <motion.div {...rise(0.25)}>
            {project.subtitle && (
              <p className="font-display text-3xl italic leading-tight sm:text-4xl">{project.subtitle}</p>
            )}
          </motion.div>
          <motion.div {...rise(0.35)} className="flex flex-col items-start gap-8">
            {project.summary && <p className="max-w-[480px] text-lg leading-relaxed text-mist-200">{project.summary}</p>}
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary group">
                  View live website
                  <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </a>
              )}
              <a href="#overview" className="btn-ghost">Explore project</a>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div {...rise(0.5)} className="container-page pb-24">
        <div className="relative aspect-[16/9] overflow-hidden border border-ink-700 bg-ink-800">
          {src ? (
            <img
              src={optimizeImage(src, 1600)}
              alt={featured?.altText || featured?.title || "Featured screenshot"}
              className="h-full w-full object-cover object-top"
              loading="eager"
              decoding="async"
            />
          ) : (
            <PlaceholderShot />
          )}
          {featured?.type === "video" && (
            <a href="#gallery" aria-label={`Watch ${featured.title} in the gallery`} className="absolute inset-0 flex items-center justify-center bg-ink-950/30">
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-white">
                <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </a>
          )}
        </div>
        {tech.length > 0 && (
          <p className="mt-4 font-mono text-[12px] uppercase tracking-[0.14em] text-mist-400">{tech.join("  /  ")}</p>
        )}
      </motion.div>
    </section>
  );
}
