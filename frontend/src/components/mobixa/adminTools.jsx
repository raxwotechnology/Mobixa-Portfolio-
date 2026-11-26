import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, errMsg } from '@/lib/client-api';

// Content the admin added from this page lives in the database. A section shows it instead of the built-in
// sample content as soon as it has at least one item of its kind.
const Ctx = createContext({ items: [], isAdmin: false, reload: () => {} });
export const usePortfolio = () => useContext(Ctx);

export function PortfolioProvider({ children }) {
  const [items, setItems] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const reload = useCallback(() => {
    api('/api/portfolio').then((d) => setItems(d.items)).catch(() => {});
  }, []);

  useEffect(() => {
    reload();
    api('/api/auth/me').then((d) => setIsAdmin(Boolean(d.admin))).catch(() => {});
  }, [reload]);

  return <Ctx.Provider value={{ items, isAdmin, reload }}>{children}</Ctx.Provider>;
}

export const useKind = (kind) => usePortfolio().items.filter((i) => i.kind === kind);

const FILE = ['file', 'Image (JPG, PNG or WebP, max 2 MB)', 'file'];
const KINDS = {
  client: { title: 'Client logos', fields: [['name', 'Client name'], FILE] },
  gallery: {
    title: 'Gallery photos',
    fields: [['title', 'Caption'], ['galleryType', 'Type', 'select', [['system', 'System screenshot'], ['shop', 'Used in a shop']]], FILE],
  },
  testimonial: {
    title: 'Testimonials',
    fields: [['name', 'Customer name'], ['shop', 'Shop'], ['rating', 'Rating', 'select', [5, 4, 3, 2, 1].map((n) => [n, `${n} stars`])], ['text', 'What they said', 'textarea']],
  },
  video: {
    title: 'Feature videos',
    fields: [['title', 'Video title'], ['youtube', 'YouTube link'], ['steps', 'Steps shown beside the video (one per line, optional)', 'textarea']],
  },
  voice: { title: 'Customer voice videos', fields: [['name', 'Customer name'], ['shop', 'Shop'], ['youtube', 'YouTube link']] },
};

const box = 'mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-blue-700';

function Manager({ kind, onClose }) {
  const { reload } = usePortfolio();
  const list = useKind(kind);
  const cfg = KINDS[kind];
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  async function add(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setBusy(true);
    setError('');
    try {
      const body = new FormData(form);
      body.set('kind', kind);
      const res = await fetch('/api/admin/portfolio', { method: 'POST', body, credentials: 'same-origin' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? 'Could not save');
      form.reset();
      reload();
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  }

  async function remove(item) {
    if (!window.confirm('Delete this item?')) return;
    try {
      await api(`/api/admin/portfolio/${item.id}`, { method: 'DELETE' });
      reload();
    } catch (err) {
      setError(errMsg(err));
    }
  }

  return (
    <div role="dialog" aria-modal="true" aria-label={cfg.title} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4" onClick={onClose}>
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 text-stone-900" onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold">{cfg.title}</h3>
          <button type="button" onClick={onClose} aria-label="Close" className="text-2xl leading-none text-stone-500 hover:text-stone-900">×</button>
        </div>

        <form onSubmit={add} className="grid gap-3">
          {cfg.fields.map(([name, label, type = 'text', opts]) => (
            <label key={name} className="text-sm font-semibold">
              {label}
              {type === 'select' ? (
                <select name={name} className={box}>{opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              ) : type === 'textarea' ? (
                <textarea name={name} rows={3} className={box} required={name !== 'steps'} />
              ) : type === 'file' ? (
                <input name={name} type="file" accept="image/jpeg,image/png,image/webp" required className={box} />
              ) : (
                <input name={name} required maxLength={120} className={box} />
              )}
            </label>
          ))}
          {error && <p role="alert" className="text-sm font-medium text-red-700">{error}</p>}
          <button disabled={busy} className="rounded-md bg-blue-700 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">
            {busy ? 'Saving…' : 'Add'}
          </button>
        </form>

        {list.length > 0 && (
          <div className="mt-6 border-t border-stone-300 pt-4">
            <div className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-500">Added so far</div>
            <ul className="space-y-1.5">
              {list.map((it) => (
                <li key={it.id} className="flex items-center justify-between gap-3 rounded-md border border-stone-200 px-3 py-2 text-sm">
                  <span className="truncate">{it.title || it.name}{it.shop ? ` · ${it.shop}` : ''}</span>
                  <button type="button" onClick={() => remove(it)} className="shrink-0 font-semibold text-red-700 hover:underline">Delete</button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/** Shown only while an admin is signed in. Opens the add / delete panel for one kind of content. */
export function AdminTools({ kind, className = '' }) {
  const { isAdmin } = usePortfolio();
  const [open, setOpen] = useState(false);
  if (!isAdmin) return null;
  return (
    <div className={className}>
      <button type="button" onClick={() => setOpen(true)}
        className="rounded-md border-2 border-dashed border-blue-700 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">
        + Add / manage {KINDS[kind].title.toLowerCase()}
      </button>
      {open && <Manager kind={kind} onClose={() => setOpen(false)} />}
    </div>
  );
}

export function AdminBadge() {
  const { isAdmin } = usePortfolio();
  if (!isAdmin) return null;
  return (
    <a href="/admin" className="fixed bottom-4 left-4 z-[65] rounded-md bg-stone-900 px-4 py-2 text-xs font-semibold text-white shadow-lg hover:bg-blue-700">
      Admin mode · Dashboard →
    </a>
  );
}
