// Shared types. Safe to import from both server and client code.

export type MediaStatus = "draft" | "published" | "hidden";
export type MediaType = "image" | "video";
export type MediaSource = "cloudinary" | "youtube" | "vimeo";

export interface Fact {
  label: string;
  value: string;
}
export interface Feature {
  title: string;
  description: string;
}
export interface Technology {
  name: string;
  category: string;
}
export interface Outcome {
  title: string;
  description: string;
}
export interface SocialLink {
  label: string;
  url: string;
}

export interface ProjectDTO {
  title: string;
  subtitle: string;
  eyebrow: string;
  summary: string;
  overviewHeading: string;
  overview: string;
  liveUrl: string;
  facts: Fact[];
  features: Feature[];
  technologies: Technology[];
  responsibilities: string[];
  outcomes: Outcome[];
}

export interface SettingsDTO {
  ownerName: string;
  contactEmail: string;
  socialLinks: SocialLink[];
  seoTitle: string;
  seoDescription: string;
}

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  displayOrder: number;
  isVisible: boolean;
}

export interface MediaDTO {
  id: string;
  title: string;
  caption: string;
  altText: string;
  type: MediaType;
  source: MediaSource;
  url: string;
  externalId: string;
  embedUrl: string;
  publicId: string;
  thumbnailUrl: string;
  categoryId: string | null;
  categoryName: string;
  displayOrder: number;
  isFeatured: boolean;
  status: MediaStatus;
  bytes: number;
  createdAt: string;
}

export interface PublicContent {
  project: ProjectDTO;
  settings: SettingsDTO;
  categories: CategoryDTO[];
  media: MediaDTO[];
  usingDefaults: boolean;
}

export interface ActivityDTO {
  id: string;
  adminEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  detail: string;
  createdAt: string;
}

export interface DashboardStats {
  published: number;
  drafts: number;
  hidden: number;
  videos: number;
  categories: number;
  missingAlt: number;
}

export const ALLOWED_IMAGE_FORMATS = ["jpg", "jpeg", "png", "webp"] as const;
export const ALLOWED_VIDEO_FORMATS = ["mp4", "webm"] as const;
export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
