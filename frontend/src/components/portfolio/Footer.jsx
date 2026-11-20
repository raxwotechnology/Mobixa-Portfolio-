export function Footer({ title, ownerName }) {
  return (
    <footer className="border-t border-ink-700">
      <div className="container-page flex flex-col items-center justify-between gap-3 py-8 text-sm text-mist-400 sm:flex-row">
        <p>
          © {new Date().getFullYear()} <a href="https://raxwo.net/" target="_blank" rel="noopener noreferrer" className="hover:text-brand-soft">Raxwo (Pvt) LTD</a>. {title}. All rights reserved.
        </p>
        <a href="#top" className="hover:text-brand-soft">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
