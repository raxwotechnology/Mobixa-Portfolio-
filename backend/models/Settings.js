/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import mongoose, { Schema } from "mongoose";
const SettingsSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    ownerName: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    socialLinks: [{ _id: false, label: String, url: String }],
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
  },
  { timestamps: true },
);
export const Settings = mongoose.models.Settings || mongoose.model("Settings", SettingsSchema);
