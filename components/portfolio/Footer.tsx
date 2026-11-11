export function Footer({ title, ownerName }: { title: string; ownerName: string }) {
  return (
    <footer className="border-t border-ink-700">
      <div className="container-page flex flex-col items-center justify-between gap-3 py-8 text-sm text-mist-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {ownerName || title}. {title} portfolio.
        </p>
        <a href="#top" className="hover:text-brand-soft">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
