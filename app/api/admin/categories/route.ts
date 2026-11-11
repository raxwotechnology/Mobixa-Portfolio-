import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { parseBody, route } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { connectDb } from "@/lib/db";
import { toCategoryDTO } from "@/lib/dto";
import { categoryCreateSchema } from "@/lib/validators";
import { logActivity } from "@/lib/activity";
import { listCategories } from "@/lib/admin-data";
import { slugify } from "@/lib/media-utils";
import { Category } from "@/models/Category";

export const dynamic = "force-dynamic";

export const GET = route(async (req) => {
  await requireAdminApi(req);
  return NextResponse.json({ categories: await listCategories() });
});

export const POST = route(async (req) => {
  const admin = await requireAdminApi(req);
  const { name } = await parseBody(req, categoryCreateSchema);
  await connectDb();

  const base = slugify(name);
  let slug = base;
  for (let n = 2; await Category.exists({ slug }); n++) slug = `${base}-${n}`;

  const last = await Category.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
  const doc = await Category.create({ name, slug, displayOrder: (last?.displayOrder ?? -1) + 1 });
  await logActivity(admin.email, "category-created", "category", String(doc._id), name);
  revalidatePath("/");
  return NextResponse.json({ category: toCategoryDTO(doc.toObject()) }, { status: 201 });
});
