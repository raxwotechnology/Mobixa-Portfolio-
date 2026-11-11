import { NextResponse } from "next/server";
import { route } from "@/lib/api";
import { getPublicContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const GET = route(async () => {
  const { categories } = await getPublicContent();
  return NextResponse.json({ categories });
});
