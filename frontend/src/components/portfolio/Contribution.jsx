import { Reveal } from "./Reveal";
export function Contribution({ items }) {
  if (!items.length) return null;
  return (
    <section className="border-y border-ink-700 bg-ink-900">
      <div className="container-page py-24">
        <div className="sec-head"><p className="eyebrow">05 — My contribution</p></div>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <h2 className="h-section">What I built</h2>
          <ul>
            {items.map((t, i) => (
              <Reveal key={`${t}-${i}`} y={12}>
                <li className="flex gap-5 border-t border-ink-700 py-4 text-lg last:border-b">
                  <span className="font-mono text-[13px] leading-[1.9] text-brand-soft">{String(i + 1).padStart(2, "0")}</span>
                  <span>{t}</span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
