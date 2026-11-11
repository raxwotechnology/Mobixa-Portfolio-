"use client";

import { motion } from "framer-motion";
import type { Feature } from "@/lib/types";
import { Reveal } from "./Reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: EASE }}
      whileHover={{ y: -6 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      }}
      className="group relative flex flex-col gap-2.5 overflow-hidden rounded-2xl border border-ink-700 bg-ink-800 p-6 transition-colors hover:border-brand/50"
    >
      <span className="spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
      <span className="relative font-display text-[15px] font-bold text-brand-soft">{String(index + 1).padStart(2, "0")}</span>
      <h3 className="relative text-lg font-semibold">{feature.title}</h3>
      {feature.description && <p className="relative text-[15px] leading-relaxed text-mist-400">{feature.description}</p>}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-brand to-cyan-300"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.3 + (index % 4) * 0.08 }}
      />
    </motion.li>
  );
}

export function Features({ features }: { features: Feature[] }) {
  if (!features.length) return null;
  return (
    <section id="features" className="container-page scroll-mt-20 py-24">
      <Reveal className="mb-12 flex max-w-[640px] flex-col gap-3">
        <p className="eyebrow">Key features</p>
        <h2 className="h-section">What shoppers can do</h2>
      </Reveal>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <FeatureCard key={`${f.title}-${i}`} feature={f} index={i} />
        ))}
      </ul>
    </section>
  );
}
