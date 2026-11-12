import { Reveal } from "./Reveal";
export function Contribution({ items }) {
  if (!items.length) return null;
  return (
    <section className="border-y border-ink-700 bg-ink-900">
      <div className="container-page grid gap-12 py-24 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="flex flex-col gap-3">
          <p className="eyebrow">My contribution</p>
          <h2 className="h-section">What I built</h2>
        </Reveal>
        <ul className="flex flex-col gap-3">
          {items.map((t, i) => (
            <Reveal key={`${t}-${i}`} delay={i * 0.06}>
              <li className="flex items-start gap-4 rounded-xl border border-ink-700 bg-ink-800 px-5 py-4">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand-soft"
                  aria-hidden="true"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                <span className="text-mist-200">{t}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
