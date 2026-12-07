import { useSearchParams } from "react-router-dom";
import { PortfolioProvider, usePortfolio } from "@/components/mobixa/adminTools";
import { ContentEditor, SECTIONS } from "@/components/admin/ContentEditor";
import { ItemsPanel } from "@/components/admin/ItemsPanel";
import { GROUPS, META } from "@/components/admin/adminMeta";
import { Icon, Loading, PageHeader } from "@/components/admin/ui";

function Screen() {
  const { items, content, loaded } = usePortfolio();
  const [params, setParams] = useSearchParams();
  const asked = params.get("tab");
  const tab = META[asked] ? asked : "plans";
  // Wait for the saved content so an editor never starts from the defaults and overwrites it.
  if (!loaded) return <Loading />;
  const [title, desc, icon] = META[tab];
  const count = (k) => items.filter((i) => i.kind === k).length;

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
      <nav aria-label="Content sections" className="lg:sticky lg:top-24 lg:self-start">
        {GROUPS.map(([group, keys]) => (
          <div key={group} className="mb-5">
            <p className="mb-2 px-1 text-[11px] font-semibold uppercase tracking-widest text-slate-400">{group}</p>
            <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden">
              {keys.map((k) => {
                const on = k === tab;
                const n = SECTIONS[k] ? (content[k] ? "✓" : "") : count(k) || "";
                return (
                  <li key={k} className="shrink-0">
                    <button
                      type="button"
                      aria-current={on ? "page" : undefined}
                      onClick={() => setParams({ tab: k }, { replace: true })}
                      className={`flex h-10 w-full items-center gap-2.5 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition ${on ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}
                    >
                      <Icon name={META[k][2]} size={16} />
                      <span className="flex-1 text-left">{META[k][0]}</span>
                      {n !== "" && <span className={`rounded-full px-1.5 text-xs font-semibold ${on ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"}`}>{n}</span>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <section className="min-w-0">
        <div className="mb-5 flex items-start gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <Icon name={icon} size={20} />
          </span>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
            <p className="mt-0.5 text-sm text-slate-500">{desc}</p>
          </div>
        </div>
        {SECTIONS[tab] ? <ContentEditor key={tab} section={tab} /> : <ItemsPanel key={tab} kind={tab} />}
      </section>
    </div>
  );
}

export default function PortfolioAdminPage() {
  return (
    <PortfolioProvider>
      <PageHeader title="Website content" subtitle="Everything visitors see on the home page is edited here. Changes go live as soon as you save." />
      <Screen />
    </PortfolioProvider>
  );
}
