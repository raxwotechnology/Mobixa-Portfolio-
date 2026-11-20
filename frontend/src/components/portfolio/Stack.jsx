import { Reveal } from "./Reveal";
export function Stack({ technologies }) {
  if (!technologies.length) return null;
  const groups = new Map();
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
          <Reveal key={cat} delay={i * 0.06}>
            <div className="glass h-full p-6">
              <h3 className="mb-4 font-mono text-[12px] uppercase tracking-[0.16em] text-brand-soft">{cat}</h3>
              <ul className="flex flex-wrap gap-2">
                {list.map((n) => (
                  <li key={n} className="rounded-lg border border-ink-600 bg-ink-900 px-3 py-1.5 font-mono text-[13px] text-mist-200">{n}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-14 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-mono text-sm uppercase tracking-[0.2em] text-mist-400">
          {[...names, ...names, ...names, ...names].map((n, i) => (
            <span key={i}>{n} <span className="ml-8 text-brand">✦</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
