import { Reveal } from "./Reveal";
export function Stack({ technologies }) {
  if (!technologies.length) return null;
  const groups = new Map();
  for (const t of technologies) {
    const key = t.category || "Other";
    groups.set(key, [...(groups.get(key) ?? []), t.name]);
  }
  return (
    <section id="stack" className="container-page scroll-mt-20 py-24">
      <div className="sec-head"><p className="eyebrow">04 — Tech stack</p></div>
      <h2 className="h-section mb-14">Built with</h2>
      <div>
        {Array.from(groups.entries()).map(([cat, list], i) => (
          <Reveal key={cat} delay={i * 0.05} y={14}>
            <div className="grid gap-3 border-t border-ink-700 py-6 last:border-b sm:grid-cols-[200px_1fr] sm:gap-8">
              <h3 className="font-mono text-[12px] uppercase tracking-[0.14em] text-mist-400">{cat}</h3>
              <p className="font-display text-3xl font-medium tracking-tight sm:text-4xl">{list.join(", ")}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
