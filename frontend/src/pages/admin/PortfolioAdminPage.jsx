import { useState } from "react";
import { KINDS, Manager, PortfolioProvider, usePortfolio } from "@/components/mobixa/adminTools";
import { ContentEditor, SECTIONS } from "@/components/mobixa/ContentEditor";

const GROUPS = [
  ["Text, prices and lists", Object.entries(SECTIONS).map(([k, c]) => [k, c.title])],
  ["Photos, videos and feedback", Object.entries(KINDS).map(([k, c]) => [k, c.title])],
];

function Editor() {
  const { loaded } = usePortfolio();
  const [tab, setTab] = useState("plans");
  // Wait for the saved content so the editor never starts from the defaults and overwrites it.
  if (!loaded) return <p className="text-stone-500">Loading…</p>;
  return (
    <>
      {GROUPS.map(([group, tabs]) => (
        <div key={group} className="mb-5">
          <div className="mb-2 font-mono text-xs uppercase tracking-widest text-stone-500">{group}</div>
          <div className="flex flex-wrap gap-2">
            {tabs.map(([k, title]) => (
              <button
                key={k}
                type="button"
                onClick={() => setTab(k)}
                className={`rounded-md px-4 py-2 text-sm font-semibold ${tab === k ? "bg-blue-700 text-white" : "border border-stone-300 bg-white text-stone-700"}`}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      ))}
      {SECTIONS[tab] ? <ContentEditor key={tab} section={tab} /> : <Manager key={tab} kind={tab} inline />}
    </>
  );
}

export default function PortfolioAdminPage() {
  return (
    <PortfolioProvider>
      <h1 className="text-2xl font-bold">Home page content</h1>
      <p className="mb-6 mt-1 text-stone-600">
        Everything on the public home page is edited here: text, prices, plans, screenshots, logos, photos, testimonials and videos. Changes show for visitors as soon as you save.
      </p>
      <Editor />
    </PortfolioProvider>
  );
}
