/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { useEffect, useState } from "react";
import { api, errMsg } from "@/lib/client-api";
import { BRAND, COMPARE, DISPLAY, HERO, PLANS, RAXWO, ROLES, STACK, STATS, WHY_US } from "@/components/mobixa/portfolioData";
import { usePortfolio } from "@/components/mobixa/adminTools";
import { Badge, Card, Icon, Kbd, Spinner } from "./ui";
import { useToast } from "./Toast";

// A tiny schema language: obj / list (of objects) / rows (of [a, b, c] tuples) plus a few leaf types.
const text = (k, label, hint) => ({ t: "text", k, label, hint });
const area = (k, label, hint) => ({ t: "area", k, label, hint });
const lines = (k, label, hint) => ({ t: "lines", k, label, hint });
const num = (k, label, hint) => ({ t: "num", k, label, hint });
const bool = (k, label) => ({ t: "bool", k, label });
const pairs = (k, label, hint) => ({ t: "pairs", k, label, hint });
const obj = (fields) => ({ t: "obj", fields });
const list = (k, label, fields, blank, noun = "item") => ({ t: "list", k, label, fields, blank, noun });
const rows = (k, label, cols, blank, cell, noun = "row") => ({ t: "rows", k, label, cols, blank, cell, noun });

const moduleFields = [
  text("emoji", "Emoji"), text("title", "Title"), text("shot", "Screenshot name", "Used when uploading screenshots for this feature."),
  area("desc", "Description"), lines("subtopics", "Highlights", "One per line."), lines("steps", "How to use", "One step per line."),
];

export const SECTIONS = {
  brand: {
    fallback: BRAND,
    schema: obj([text("name", "Name"), text("tagline", "Tagline"), text("company", "Company"), text("whatsapp", "WhatsApp number", "Country code, no plus sign. Example: 94771234567"), text("phone", "Phone (shown on the page)"), text("email", "Email"), text("address", "Location")]),
  },
  hero: { fallback: HERO, schema: obj([area("headline", "Headline"), area("sub", "Intro text")]) },
  display: {
    fallback: DISPLAY,
    schema: obj([num("deviceSizePct", "Screen size (%)", "100 is the largest size that fits. Lower it (50 to 100) for smaller screens. PC, tablet and mobile always stay the same height as each other.")]),
  },
  stats: { fallback: STATS, schema: rows(null, "Numbers", ["Emoji", "Value", "Label"], ["", "", ""], false, "number") },
  plans: {
    fallback: PLANS,
    schema: list(null, "Plans", [text("id", "Id", "Letters only, no spaces."), text("emoji", "Emoji"), text("name", "Name"), num("lkr", "Price in LKR per month", "Leave empty to show Custom."), num("usd", "Price in USDT per month"), text("for", "Who it is for"), lines("features", "Features", "One per line."), bool("popular", "Mark as most popular")],
      { id: "new", emoji: "", name: "New plan", lkr: null, usd: null, for: "", features: [], popular: false }, "plan"),
  },
  compare: {
    fallback: COMPARE,
    schema: rows(null, "Rows", ["Feature", ...PLANS.map((p) => p.name)], ["", "no", "no", "no", "no"], true, "row"),
  },
  why: { fallback: WHY_US, schema: rows(null, "Reasons", ["Emoji", "Title", "Text"], ["", "", ""], false, "reason") },
  stack: {
    fallback: STACK,
    schema: list(null, "Groups", [text("group", "Group name"), pairs("items", "Items", "One per line, written as: emoji | name")], { group: "New group", items: [] }, "group"),
  },
  about: {
    fallback: RAXWO,
    schema: obj([area("about", "About text"), rows("values", "Mission, vision and promise", ["Emoji", "Title", "Text"], ["", "", ""], false, "value"), list("websites", "Websites", [text("name", "Name"), text("url", "Website link")], { name: "", url: "" }, "website")]),
  },
  roles: {
    fallback: ROLES,
    schema: list(null, "User roles", [text("id", "Id", "Letters only, no spaces."), text("emoji", "Emoji"), text("name", "Name"), area("intro", "Intro"), list("modules", "Features", moduleFields, { emoji: "", title: "New feature", shot: "new-feature", desc: "", subtopics: [], steps: [] }, "feature")],
      { id: "new-role", emoji: "", name: "New role", intro: "", modules: [] }, "role"),
  },
};

const clone = (v) => JSON.parse(JSON.stringify(v));
const cellText = (v) => (v === true ? "yes" : v === false ? "no" : String(v ?? ""));
const cellValue = (v) => (v.trim().toLowerCase() === "yes" ? true : v.trim().toLowerCase() === "no" ? false : v);

function Labeled({ label, hint, children }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
      {hint && <span className="text-xs text-slate-500">{hint}</span>}
    </label>
  );
}

function Leaf({ node, value, onChange }) {
  if (node.t === "bool")
    return (
      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
        <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        {node.label}
      </label>
    );
  if (node.t === "num")
    return (
      <Labeled label={node.label} hint={node.hint}>
        <input type="number" min="0" className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))} />
      </Labeled>
    );
  if (node.t === "area")
    return <Labeled label={node.label} hint={node.hint}><textarea rows={3} className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /></Labeled>;
  if (node.t === "lines")
    return <Labeled label={node.label} hint={node.hint}><textarea rows={4} className="field" value={(value ?? []).join("\n")} onChange={(e) => onChange(e.target.value.split("\n"))} /></Labeled>;
  if (node.t === "pairs")
    return (
      <Labeled label={node.label} hint={node.hint}>
        <textarea rows={4} className="field" value={(value ?? []).map(([a, b]) => `${a} | ${b}`).join("\n")}
          onChange={(e) => onChange(e.target.value.split("\n").map((l) => { const [a, ...b] = l.split("|"); return [a.trim(), b.join("|").trim()]; }))} />
      </Labeled>
    );
  return <Labeled label={node.label} hint={node.hint}><input className="field" value={value ?? ""} onChange={(e) => onChange(e.target.value)} /></Labeled>;
}

function Node({ node, value, onChange }) {
  if (node.t === "obj")
    return (
      <div className="grid gap-4 sm:grid-cols-2">
        {node.fields.map((f) => (
          <div key={f.k} className={f.t === "area" || f.t === "lines" || f.t === "pairs" || f.t === "list" || f.t === "rows" ? "sm:col-span-2" : ""}>
            <Node node={f} value={value?.[f.k]} onChange={(v) => onChange({ ...value, [f.k]: v })} />
          </div>
        ))}
      </div>
    );
  if (node.t === "list" || node.t === "rows") return <Rows node={node} value={value ?? []} onChange={onChange} />;
  return <Leaf node={node} value={value} onChange={onChange} />;
}

const mini = "rounded-md px-2 py-1 text-xs font-medium text-slate-500 transition hover:bg-slate-200/70 hover:text-slate-800 disabled:opacity-30";

function Rows({ node, value, onChange }) {
  const set = (i, v) => onChange(value.map((x, j) => (j === i ? v : x)));
  const move = (i, d) => {
    const to = i + d;
    if (to < 0 || to >= value.length) return;
    const next = [...value];
    [next[i], next[to]] = [next[to], next[i]];
    onChange(next);
  };
  return (
    <div className="grid gap-3">
      {node.label && <p className="text-sm font-semibold text-slate-900">{node.label} <span className="font-normal text-slate-400">({value.length})</span></p>}
      {value.map((item, i) => (
        <div key={i} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">{node.noun} {i + 1}</span>
            <span className="flex gap-1">
              <button type="button" disabled={i === 0} onClick={() => move(i, -1)} className={mini}>Up</button>
              <button type="button" disabled={i === value.length - 1} onClick={() => move(i, 1)} className={mini}>Down</button>
              <button type="button" onClick={() => onChange(value.filter((_, j) => j !== i))} className={`${mini} !text-red-500 hover:!bg-red-50 hover:!text-red-600`}>Remove</button>
            </span>
          </div>
          {node.t === "rows" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {node.cols.map((c, ci) => (
                <Labeled key={c} label={c}>
                  <input className="field" value={node.cell && ci > 0 ? cellText(item[ci]) : (item[ci] ?? "")}
                    onChange={(e) => set(i, node.cols.map((_, k) => (k === ci ? (node.cell && ci > 0 ? cellValue(e.target.value) : e.target.value) : (item[k] ?? ""))))} />
                </Labeled>
              ))}
            </div>
          ) : (
            <Node node={{ t: "obj", fields: node.fields }} value={item} onChange={(v) => set(i, v)} />
          )}
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, clone(node.blank)])}
        className="flex h-11 items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 text-sm font-semibold text-slate-600 transition hover:border-blue-400 hover:bg-blue-50/50 hover:text-blue-700">
        <Icon name="plus" size={16} /> Add {node.noun}
      </button>
    </div>
  );
}

/** Drops blank lines and blank pairs before saving. */
function strip(node, v) {
  if (node.t === "lines") return (v ?? []).map((x) => x.trim()).filter(Boolean);
  if (node.t === "pairs") return (v ?? []).filter(([a, b]) => a || b);
  if (node.t === "obj") return Object.fromEntries(node.fields.map((f) => [f.k, strip(f, v?.[f.k])]));
  if (node.t === "list") return (v ?? []).map((item) => strip({ t: "obj", fields: node.fields }, item));
  return v;
}

export function ContentEditor({ section, onDirty }) {
  const { content, reload } = usePortfolio();
  const toast = useToast();
  const cfg = SECTIONS[section];
  const saved = content[section];
  const [draft, setDraft] = useState(() => clone(saved ?? cfg.fallback));
  const [base, setBase] = useState(() => JSON.stringify(strip(cfg.schema, clone(saved ?? cfg.fallback))));
  const [busy, setBusy] = useState(false);
  const dirty = JSON.stringify(strip(cfg.schema, draft)) !== base;

  async function save() {
    setBusy(true);
    try {
      const data = strip(cfg.schema, draft);
      await api(`/api/admin/portfolio/content/${section}`, { method: "PUT", body: { data } });
      setBase(JSON.stringify(data));
      reload();
      toast("success", "Saved. The website now shows this.");
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    onDirty?.(dirty);
    return () => onDirty?.(false);
  }, [dirty]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !busy) save();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }); // runs every render so it always saves the latest draft

  async function reset() {
    if (!window.confirm("Go back to the original text for this section?")) return;
    setBusy(true);
    try {
      await api(`/api/admin/portfolio/content/${section}`, { method: "DELETE" });
      const fresh = clone(cfg.fallback);
      setDraft(fresh);
      setBase(JSON.stringify(strip(cfg.schema, fresh)));
      reload();
      toast("success", "Restored the original.");
    } catch (e) {
      toast("error", errMsg(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4 pb-24">
      <Card>
        <Node node={cfg.schema} value={draft} onChange={setDraft} />
      </Card>
      <div className="sticky bottom-4 z-20 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white/95 px-4 py-3 shadow-lg shadow-slate-900/10 backdrop-blur">
        <div className="flex items-center gap-2 text-sm">
          {dirty ? <Badge tone="amber">Unsaved changes</Badge> : <Badge tone="green">All changes saved</Badge>}
          {saved ? <span className="hidden text-slate-400 sm:inline">Edited</span> : <span className="hidden text-slate-400 sm:inline">Using the original text</span>}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" disabled={busy || !saved} onClick={reset} className="btn-admin-ghost">Restore original</button>
          <button type="button" disabled={busy || !dirty} onClick={save} className="btn-admin">
            {busy ? (<><Spinner /> Saving…</>) : (<>Save changes <Kbd>Ctrl S</Kbd></>)}
          </button>
        </div>
      </div>
    </div>
  );
}
