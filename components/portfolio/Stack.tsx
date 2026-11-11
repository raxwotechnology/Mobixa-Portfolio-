import type { Technology } from "@/lib/types";
import { Reveal } from "./Reveal";

export function Stack({ technologies }: { technologies: Technology[] }) {
  if (!technologies.length) return null;
  const groups = new Map<string, string[]>();
  for (const t of technologies) {
    const key = t.category || "Other";
    groups.set(key, [...(groups.get(key) ?? []), t.name]);
  }
  const names = technologies.map((t) => t.name);

  return (
    <section id="stack" className="container-page scroll-mt-20 py-24">
      <Reveal className="mb-12 flex flex-col gap-3">
        <p className="eyebrow">Tech stack</p>
        <h2 className="h-section">Built with</h2>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from(groups.entries()).map(([cat, list], i) => (
          <Reveal key={cat} delay={i * 0.07}>
            <div className="h-full rounded-2xl border border-ink-700 bg-ink-800 p-6">
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-brand-soft">{cat}</h3>
              <ul className="flex flex-wrap gap-2">
                {list.map((n) => (
                  <li key={n} className="rounded-lg border border-ink-600 bg-ink-900 px-3 py-1.5 text-sm text-mist-200 transition-colors hover:border-brand/60">
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="relative mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-3xl font-bold text-ink-600">
          {[...names, ...names, ...names, ...names].map((n, i) => (
            <span key={i}>{n}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
