import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { getPublicContent } from "@/lib/content";

export const dynamic = "force-dynamic";

// Public: published project information only.
export const GET = route(async () => {
  const { project, settings } = await getPublicContent();
  return NextResponse.json({ project, settings });
});
