import { useApi } from "@/hooks/useApi";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";
import { Spinner } from "@/components/admin/ui";

// Shows the public page including draft media. Lives inside the admin gate, so only signed-in admins see it.
export default function PreviewPage() {
  const { data, error } = useApi("/api/admin/preview");
  if (error)
    return (
      <p role="alert" className="text-red-600">
        {error}
      </p>
    );
  if (!data) return <Spinner />;
  return (
    <div className="-m-4 sm:-m-8">
      <div className="sticky top-0 z-[120] bg-amber-400 px-4 py-2 text-center text-sm font-semibold text-slate-900">
        Preview — includes draft media that visitors cannot see yet.
      </div>
      <div className="bg-ink-950 text-mist-100">
        <PortfolioPage content={data} />
      </div>
    </div>
  );
}
