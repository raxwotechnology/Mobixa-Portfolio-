import { Reveal } from "./Reveal";
export function Results({ outcomes }) {
  if (!outcomes.length) return null;
  return (
    <section id="results" className="container-page scroll-mt-20 py-24">
      <div className="sec-head"><p className="eyebrow">06 — Results</p></div>
      <h2 className="h-section mb-14">Outcomes</h2>
      <div className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
        {outcomes.map((o, i) => (
          <Reveal key={`${o.title}-${i}`} delay={i * 0.06} y={14}>
            <div className="h-full border-t border-ink-700 py-6">
              <h3 className="font-display text-2xl font-medium tracking-tight">{o.title}</h3>
              {o.description && <p className="mt-3 text-mist-400">{o.description}</p>}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
