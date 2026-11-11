import { listCategories } from "@/lib/admin-data";
import { CategoriesManager } from "@/components/admin/CategoriesManager";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  return <CategoriesManager initial={await listCategories()} />;
}
