import { useState } from "react";
import { KINDS, Manager, PortfolioProvider } from "@/components/mobixa/adminTools";

export default function PortfolioAdminPage() {
  const [kind, setKind] = useState("client");
  return (
    <PortfolioProvider>
      <h1 className="text-2xl font-bold">Home page content</h1>
      <p className="mb-6 mt-1 text-stone-600">
        Add client logos, gallery photos, testimonials and videos here. Visitors see them on the home page as soon as you save.
      </p>
      <div className="mb-6 flex flex-wrap gap-2">
        {Object.entries(KINDS).map(([k, c]) => (
          <button
            key={k}
            type="button"
            onClick={() => setKind(k)}
            className={`rounded-md px-4 py-2 text-sm font-semibold ${kind === k ? "bg-blue-700 text-white" : "border border-stone-300 bg-white text-stone-700"}`}
          >
            {c.title}
          </button>
        ))}
      </div>
      <Manager key={kind} kind={kind} inline />
    </PortfolioProvider>
  );
}
