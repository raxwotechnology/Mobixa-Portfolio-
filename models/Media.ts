import mongoose, { Schema, type Model } from "mongoose";
import type { MediaSource, MediaStatus, MediaType } from "@/lib/types";

export interface MediaDoc {
  _id: mongoose.Types.ObjectId;
  title: string;
  caption: string;
  altText: string;
  type: MediaType;
  source: MediaSource;
  url: string;
  externalId: string;
  publicId: string;
  thumbnailUrl: string;
  categoryId: mongoose.Types.ObjectId | null;
  displayOrder: number;
  isFeatured: boolean;
  status: MediaStatus;
  bytes: number;
  createdAt: Date;
  updatedAt: Date;
}

const MediaSchema = new Schema<MediaDoc>(
  {
    title: { type: String, required: true, trim: true },
    caption: { type: String, default: "" },
    altText: { type: String, default: "" },
    type: { type: String, enum: ["image", "video"], required: true },
    source: { type: String, enum: ["cloudinary", "youtube", "vimeo"], required: true },
    url: { type: String, required: true },
    externalId: { type: String, default: "" },
    publicId: { type: String, default: "" },
    thumbnailUrl: { type: String, default: "" },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", default: null },
    displayOrder: { type: Number, default: 0, index: true },
    isFeatured: { type: Boolean, default: false },
    status: { type: String, enum: ["draft", "published", "hidden"], default: "draft", index: true },
    bytes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export const Media: Model<MediaDoc> = mongoose.models.Media || mongoose.model<MediaDoc>("Media", MediaSchema);
