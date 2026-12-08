/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import mongoose, { Schema } from "mongoose";
const ActivitySchema = new Schema(
  {
    adminEmail: { type: String, default: "" },
    action: { type: String, required: true, index: true },
    resourceType: { type: String, default: "" },
    resourceId: { type: String, default: "" },
    detail: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);
ActivitySchema.index({ createdAt: -1 });
export const ActivityLog = mongoose.models.ActivityLog || mongoose.model("ActivityLog", ActivitySchema);
