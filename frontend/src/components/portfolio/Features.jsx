import { Reveal } from "./Reveal";
export function Features({ features }) {
  if (!features.length) return null;
  return (
    <section id="features" className="border-y border-ink-700 bg-ink-900">
      <div className="container-page scroll-mt-20 py-24">
        <div className="sec-head"><p className="eyebrow">02 — Key features</p></div>
        <h2 className="h-section mb-14 max-w-[680px]">What shoppers can do</h2>
        <ul>
          {features.map((f, i) => (
            <Reveal key={`${f.title}-${i}`} y={14}>
              <li className="group grid items-baseline gap-2 border-t border-ink-700 py-6 transition-colors last:border-b hover:border-brand sm:grid-cols-[80px_1fr_1.2fr] sm:gap-8">
                <span className="font-mono text-[13px] text-brand-soft">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-display text-2xl font-medium tracking-tight transition-transform group-hover:translate-x-2">{f.title}</h3>
                {f.description && <p className="text-mist-400">{f.description}</p>}
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
