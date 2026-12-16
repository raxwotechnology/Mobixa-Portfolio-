/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '@/lib/client-api';
import { BRAND } from './portfolioData';

// Content the admin added lives in the database. A section shows it instead of the built-in
// sample content as soon as it has at least one item of its kind.
const Ctx = createContext({ items: [], content: {}, loaded: false, version: 0, reload: () => {} });
export const usePortfolio = () => useContext(Ctx);

export function PortfolioProvider({ children }) {
  const [items, setItems] = useState([]);
  const [content, setContent] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [version, setVersion] = useState(0);

  const reload = useCallback(() => {
    api('/api/portfolio').then((d) => { setItems(d.items); setContent(d.content ?? {}); setVersion((v) => v + 1); }).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return <Ctx.Provider value={{ items, content, loaded, version, reload }}>{children}</Ctx.Provider>;
}

export const useKind = (kind) => usePortfolio().items.filter((i) => i.kind === kind);
/** Admin-edited version of a section, or the built-in default when none was saved. */
export const useSection = (name, fallback) => usePortfolio().content[name] ?? fallback;
export const useBrand = () => ({ ...BRAND, ...usePortfolio().content.brand });
/** Image sources for one screenshot, uploaded one first, then the file in /public/portfolio/screens. */
export function useShotSrcs(shot, device) {
  const up = usePortfolio().items.filter((i) => i.kind === 'screen' && i.title === shot && i.device === device).at(-1);
  return [...(up ? [up.imageUrl] : []), `/portfolio/screens/${shot}-${device}.png`, `/portfolio/screens/${shot}.png`];
}
