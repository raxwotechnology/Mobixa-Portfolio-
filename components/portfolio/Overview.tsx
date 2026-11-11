import type { ProjectDTO } from "@/lib/types";
import { Reveal } from "./Reveal";

export function Overview({ project }: { project: ProjectDTO }) {
  return (
    <section id="overview" className="scroll-mt-20 border-y border-ink-700 bg-ink-900">
      <div className="container-page grid gap-12 py-24 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex min-w-0 flex-col gap-5">
          <p className="eyebrow">Overview</p>
          <h2 className="h-section">{project.overviewHeading || project.title}</h2>
          {project.overview && <p className="text-[17px] leading-relaxed text-mist-400">{project.overview}</p>}
        </Reveal>

        {project.facts.length > 0 && (
          <Reveal delay={0.12}>
            <dl className="overflow-hidden rounded-2xl border border-ink-700 bg-ink-800">
              {project.facts.map((f, i) => (
                <div
                  key={`${f.label}-${i}`}
                  className="border-b border-ink-700 px-6 py-5 transition-colors last:border-b-0 hover:bg-mist-100/[0.03]"
                >
                  <dt className="text-[13px] text-mist-400">{f.label}</dt>
                  <dd className="mt-1 font-medium">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
