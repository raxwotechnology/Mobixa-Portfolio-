import { Reveal } from "./Reveal";

// Radius of the ring as a share of the circle's width.
const R = "calc(min(92vw, 520px) * 0.38)";

export function Stack({ technologies }) {
  if (!technologies.length) return null;
  const groups = new Map();
  for (const t of technologies) {
    const key = t.category || "Other";
    groups.set(key, [...(groups.get(key) ?? []), t.name]);
  }
  const n = technologies.length;
  return (
    <section id="stack" className="container-page scroll-mt-20 overflow-hidden py-24">
      <Reveal className="mb-12 flex flex-col items-center gap-3 text-center">
        <p className="eyebrow">Tech stack</p>
        <h2 className="h-section">Built with</h2>
      </Reveal>

      <Reveal>
        <div className="relative mx-auto aspect-square w-[min(92vw,520px)]">
          <div className="absolute inset-[11%] rounded-full border border-dashed border-ink-600" aria-hidden="true" />
          <div className="absolute inset-[30%] rounded-full border border-ink-700" aria-hidden="true" />
          <div className="absolute inset-[34%] rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />

          <div className="glass absolute inset-[36%] flex flex-col items-center justify-center rounded-full text-center">
            <span className="text-3xl font-bold leading-none text-brand-soft sm:text-4xl">{n}</span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mist-400 sm:text-[11px]">technologies</span>
          </div>

          <div className="absolute inset-0 animate-orbit motion-reduce:animate-none [&:hover]:[animation-play-state:paused]" aria-hidden="true">
            {technologies.map((t, i) => {
              const a = (360 / n) * i;
              return (
                <div key={`${t.name}-${i}`} className="absolute left-1/2 top-1/2" style={{ transform: `rotate(${a}deg) translateY(calc(-1 * ${R})) rotate(${-a}deg)` }}>
                  <div className="absolute -translate-x-1/2 -translate-y-1/2">
                    <div className="animate-orbit-rev motion-reduce:animate-none">
                      <span className="glass block whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[12px] text-mist-100 shadow-[0_0_20px_-6px_rgba(16,185,129,0.6)] sm:px-4 sm:text-[13px]">
                        {t.name}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>

      <ul className="mx-auto mt-12 flex max-w-[820px] flex-wrap justify-center gap-x-10 gap-y-4">
        {Array.from(groups.entries()).map(([cat, list]) => (
          <li key={cat} className="text-center">
            <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-brand-soft">{cat}</span>
            <span className="text-mist-200">{list.join(", ")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
