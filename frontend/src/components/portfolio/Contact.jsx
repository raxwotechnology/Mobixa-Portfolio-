import { Reveal } from "./Reveal";
function safeHref(url) {
  try {
    const u = new URL(url);
    return u.protocol === "https:" || u.protocol === "http:" ? u.toString() : null;
  } catch {
    return null;
  }
}
export function Contact({ settings, liveUrl }) {
  const links = settings.socialLinks
    .map((l) => ({ label: l.label, href: safeHref(l.url) }))
    .filter((l) => !!l.href);
  return (
    <section id="contact" className="container-page scroll-mt-20 py-24">
      <div className="sec-head"><p className="eyebrow">07 — Contact</p></div>
      <Reveal>
        <h2 className="font-display text-[clamp(44px,9vw,120px)] font-medium leading-[0.95] tracking-[-0.03em]">
          Let&apos;s work <em className="text-brand-soft">together</em>.
        </h2>
        <p className="mt-8 max-w-[520px] text-lg text-mist-200">
          Interested in a similar project{settings.ownerName ? `, or want to talk to ${settings.ownerName}` : ""}? Get in touch.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          {settings.contactEmail && (
            <a href={`mailto:${settings.contactEmail}`} className="font-display text-2xl underline decoration-brand decoration-2 underline-offset-8 hover:text-brand-soft sm:text-4xl">
              {settings.contactEmail}
            </a>
          )}
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">Visit live site</a>
          )}
        </div>
        {links.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-6 font-mono text-[12px] uppercase tracking-[0.14em]">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-mist-400 hover:text-brand-soft">{l.label} ↗</a>
              </li>
            ))}
          </ul>
        )}
      </Reveal>
    </section>
  );
}
