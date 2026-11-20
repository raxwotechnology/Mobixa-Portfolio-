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
      <Reveal>
        <div className="glass relative overflow-hidden px-6 py-16 text-center sm:px-12">
          <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-[480px] -translate-x-1/2 rounded-full bg-brand/25 blur-[100px]" aria-hidden="true" />
          <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-5">
            <p className="eyebrow">Contact</p>
            <h2 className="h-section">Let&apos;s build together</h2>
            <p className="text-mist-400">
              Interested in a similar project{settings.ownerName ? `, or want to talk to ${settings.ownerName}` : ""}? Get in touch.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-2">
              {settings.contactEmail && (
                <a href={`mailto:${settings.contactEmail}`} className="btn-primary max-w-full break-all py-3 text-center">{settings.contactEmail}</a>
              )}
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost">Visit live site</a>
              )}
            </div>
            {links.length > 0 && (
              <ul className="flex flex-wrap justify-center gap-6 pt-4 font-mono text-[12px] uppercase tracking-[0.14em]">
                {links.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-mist-400 hover:text-brand-soft">{l.label} ↗</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
