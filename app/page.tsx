import type { Metadata } from "next";
import { getPublicContent } from "@/lib/content";
import { PortfolioPage } from "@/components/portfolio/PortfolioPage";

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  const { project, settings } = await getPublicContent();
  const title = settings.seoTitle || `${project.title} — Project Portfolio`;
  const description = settings.seoDescription || project.summary;
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Home() {
  const content = await getPublicContent();
  return <PortfolioPage content={content} />;
}
