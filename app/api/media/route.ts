import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { getPublicContent } from "@/lib/content";

export const dynamic = "force-dynamic";

// Public: published media only, in display order.
export const GET = route(async () => {
  const { media } = await getPublicContent();
  return NextResponse.json({ media });
});
