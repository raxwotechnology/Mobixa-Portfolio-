import { Reveal } from "./Reveal";
export function Overview({ project }) {
  return (
    <section id="overview" className="container-page scroll-mt-20 py-24">
      <div className="sec-head"><p className="eyebrow">01 — Overview</p></div>
      <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-24">
        <Reveal className="min-w-0">
          <h2 className="h-section">{project.overviewHeading || project.title}</h2>
          {project.overview && <p className="mt-8 max-w-[560px] text-lg leading-relaxed text-mist-200">{project.overview}</p>}
        </Reveal>
        {project.facts.length > 0 && (
          <Reveal delay={0.12}>
            <dl>
              {project.facts.map((f, i) => (
                <div key={`${f.label}-${i}`} className="grid grid-cols-[110px_1fr] gap-4 border-t border-ink-700 py-4 last:border-b">
                  <dt className="font-mono text-[12px] uppercase tracking-[0.14em] text-mist-400">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
