import mongoose, { Schema, type Model } from "mongoose";
import type { ProjectDTO } from "@/lib/types";

export interface ProjectDoc extends ProjectDTO {
  _id: mongoose.Types.ObjectId;
  slug: string;
  updatedAt: Date;
}

const ProjectSchema = new Schema<ProjectDoc>(
  {
    slug: { type: String, required: true, unique: true, default: "mobixa" },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: "" },
    eyebrow: { type: String, default: "" },
    summary: { type: String, default: "" },
    overviewHeading: { type: String, default: "" },
    overview: { type: String, default: "" },
    liveUrl: { type: String, default: "" },
    facts: [{ _id: false, label: String, value: String }],
    features: [{ _id: false, title: String, description: String }],
    technologies: [{ _id: false, name: String, category: String }],
    responsibilities: [String],
    outcomes: [{ _id: false, title: String, description: String }],
  },
  { timestamps: true }
);

export const Project: Model<ProjectDoc> =
  mongoose.models.Project || mongoose.model<ProjectDoc>("Project", ProjectSchema);
