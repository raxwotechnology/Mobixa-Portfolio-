import mongoose, { Schema, type Model } from "mongoose";
import type { SettingsDTO } from "@/lib/types";

export interface SettingsDoc extends SettingsDTO {
  _id: mongoose.Types.ObjectId;
  key: string;
}

const SettingsSchema = new Schema<SettingsDoc>(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    ownerName: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    socialLinks: [{ _id: false, label: String, url: String }],
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true }
);

export const Settings: Model<SettingsDoc> =
  mongoose.models.Settings || mongoose.model<SettingsDoc>("Settings", SettingsSchema);
