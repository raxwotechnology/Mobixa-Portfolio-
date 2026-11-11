import { getPublicContent } from "@/lib/content";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";

export const dynamic = "force-dynamic";

// Shows the public page including draft media. Lives inside the admin gate, so only signed-in admins see it.
export default async function PreviewPage() {
  const content = await getPublicContent({ includeDrafts: true });
  return (
    <div className="-m-4 sm:-m-8">
      <div className="sticky top-0 z-[120] bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-slate-900">
        Preview — includes draft media that visitors cannot see yet.
      </div>
      <div className="bg-ink-950 text-mist-100">
        <PortfolioPage content={content} />
      </div>
    </div>
  );
}
