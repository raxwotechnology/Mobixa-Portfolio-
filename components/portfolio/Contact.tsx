"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import type { SettingsDTO } from "@/lib/types";
import { Reveal } from "./Reveal";

function safeHref(url: string): string | null {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      className="inline-block"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export function Contact({ settings, liveUrl }: { settings: SettingsDTO; liveUrl: string }) {
  const links = settings.socialLinks
    .map((l) => ({ label: l.label, href: safeHref(l.url) }))
    .filter((l): l is { label: string; href: string } => !!l.href);

  return (
    <section id="contact" className="container-page scroll-mt-20 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-ink-600 bg-ink-900 px-6 py-16 text-center sm:px-12">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-[480px] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
            <p className="eyebrow">Contact</p>
            <h2 className="h-section">Let&apos;s work together</h2>
            <p className="text-mist-400">
              Interested in a similar project{settings.ownerName ? `, or want to talk to ${settings.ownerName}` : ""}? Get in touch.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              {settings.contactEmail && (
                <Magnetic>
                  <a href={`mailto:${settings.contactEmail}`} className="btn-primary">
                    {settings.contactEmail}
                  </a>
                </Magnetic>
              )}
              {liveUrl && (
                <Magnetic>
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                    Visit live site
                  </a>
                </Magnetic>
              )}
            </div>
            {links.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-5 pt-4 text-sm">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-mist-200 underline-offset-4 hover:text-brand-soft hover:underline">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
