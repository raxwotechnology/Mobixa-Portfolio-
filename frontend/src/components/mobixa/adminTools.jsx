import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, errMsg } from '@/lib/client-api';
import { BRAND, ROLES } from './portfolioData';

// Content the admin added from this page lives in the database. A section shows it instead of the built-in
// sample content as soon as it has at least one item of its kind.
const Ctx = createContext({ items: [], content: {}, loaded: false, reload: () => {} });
export const usePortfolio = () => useContext(Ctx);

export function PortfolioProvider({ children }) {
  const [items, setItems] = useState([]);
  const [content, setContent] = useState({});
  const [loaded, setLoaded] = useState(false);

  const reload = useCallback(() => {
    api('/api/portfolio').then((d) => { setItems(d.items); setContent(d.content ?? {}); }).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return <Ctx.Provider value={{ items, content, loaded, reload }}>{children}</Ctx.Provider>;
}

export const useKind = (kind) => usePortfolio().items.filter((i) => i.kind === kind);
/** Admin-edited version of a section, or the built-in default when none was saved. */
export const useSection = (name, fallback) => usePortfolio().content[name] ?? fallback;
export const useBrand = () => ({ ...BRAND, ...usePortfolio().content.brand });
/** Image sources for one screenshot, uploaded one first, then the file in /public/portfolio/screens. */
export function useShotSrcs(shot, device) {
  const up = usePortfolio().items.find((i) => i.kind === 'screen' && i.title === shot && i.device === device);
  return [...(up ? [up.imageUrl] : []), `/portfolio/screens/${shot}-${device}.png`, `/portfolio/screens/${shot}.png`];
}

const SHOTS = ['hero-dashboard', 'hero-customer', ...ROLES.flatMap((r) => r.modules.map((m) => m.shot))];

const FILE = ['file', 'Image (JPG, PNG or WebP, max 2 MB)', 'file'];
export const KINDS = {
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
  screen: {
    title: 'Screenshots',
    fields: [['title', 'Screen', 'select', SHOTS.map((s) => [s, s])], ['device', 'Device', 'select', [['pc', 'PC'], ['tab', 'Tablet'], ['mobile', 'Mobile']]], FILE],
  },
  voice: { title: 'Customer voice videos', fields: [['name', 'Customer name'], ['shop', 'Shop'], ['youtube', 'YouTube link']] },
};

const box = 'mt-1 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 outline-none focus:border-blue-700';

export function Manager({ kind, onClose, inline = false }) {
  const { reload } = usePortfolio();
  const list = useKind(kind);
  const cfg = KINDS[kind];
  const { content } = usePortfolio();
  // Screenshots can target any module, including ones added to the Features section.
  const shots = ['hero-dashboard', 'hero-customer', ...(content.roles ?? ROLES).flatMap((r) => r.modules.map((m) => m.shot))];
  const fields = kind === 'screen' ? [['title', 'Screen', 'select', [...new Set(shots)].map((x) => [x, x])], ...cfg.fields.slice(1)] : cfg.fields;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (inline) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, inline]);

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
    <div {...(inline ? {} : { role: 'dialog', 'aria-modal': true, 'aria-label': cfg.title, className: 'fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4', onClick: onClose })}>
      <div className={inline ? 'w-full max-w-xl rounded-lg border border-stone-300 bg-white p-6 text-stone-900' : 'max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg bg-white p-6 text-stone-900'} onClick={(e) => e.stopPropagation()}>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xl font-bold">{cfg.title}</h3>
          {!inline && <button type="button" onClick={onClose} aria-label="Close" className="text-2xl leading-none text-stone-500 hover:text-stone-900">×</button>}
        </div>

        <form onSubmit={add} className="grid gap-3">
          {fields.map(([name, label, type = 'text', opts]) => (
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
                  <span className="truncate">{it.title || it.name}{it.device ? ` · ${it.device}` : ''}{it.shop ? ` · ${it.shop}` : ''}</span>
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
