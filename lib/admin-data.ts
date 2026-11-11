import { connectDb } from "./db";
import { Project } from "@/models/Project";
import { Settings } from "@/models/Settings";
import { Category } from "@/models/Category";
import { Media } from "@/models/Media";
import { ActivityLog } from "@/models/ActivityLog";
import { toActivityDTO, toCategoryDTO, toMediaDTO, toProjectDTO, toSettingsDTO } from "./dto";
import type { ActivityDTO, CategoryDTO, DashboardStats, MediaDTO, ProjectDTO, SettingsDTO } from "./types";

export async function listCategories(): Promise<CategoryDTO[]> {
  await connectDb();
  const cats = await Category.find().sort({ displayOrder: 1 }).lean();
  return cats.map(toCategoryDTO);
}

export async function categoryNameMap(): Promise<Map<string, string>> {
  await connectDb();
  const cats = await Category.find().lean();
  return new Map(cats.map((c) => [String(c._id), c.name]));
}

export async function listMedia(): Promise<MediaDTO[]> {
  await connectDb();
  const [cats, media] = await Promise.all([
    Category.find().lean(),
    Media.find().sort({ displayOrder: 1, createdAt: 1 }).lean(),
  ]);
  const names = new Map(cats.map((c) => [String(c._id), c.name]));
  return media.map((m) => toMediaDTO(m, names));
}

export async function getProjectForEdit(): Promise<ProjectDTO> {
  await connectDb();
  return toProjectDTO(await Project.findOne({ slug: "mobixa" }).lean());
}

export async function getSettingsForEdit(): Promise<SettingsDTO> {
  await connectDb();
  return toSettingsDTO(await Settings.findOne({ key: "main" }).lean());
}

export async function listActivity(limit = 100): Promise<ActivityDTO[]> {
  await connectDb();
  const rows = await ActivityLog.find().sort({ createdAt: -1 }).limit(limit).lean();
  return rows.map(toActivityDTO);
}

export async function getStats(): Promise<DashboardStats> {
  await connectDb();
  const [published, drafts, hidden, videos, categories, missingAlt] = await Promise.all([
    Media.countDocuments({ status: "published" }),
    Media.countDocuments({ status: "draft" }),
    Media.countDocuments({ status: "hidden" }),
    Media.countDocuments({ type: "video" }),
    Category.countDocuments(),
    Media.countDocuments({ type: "image", $or: [{ altText: "" }, { altText: { $exists: false } }] }),
  ]);
  return { published, drafts, hidden, videos, categories, missingAlt };
}
