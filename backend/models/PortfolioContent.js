/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import mongoose, { Schema } from "mongoose";
// Admin-edited text, prices and lists for the home page, one entry per section; a missing section uses the built-in default.
const PortfolioContentSchema = new Schema(
  { key: { type: String, required: true, unique: true }, sections: { type: Schema.Types.Mixed, default: {} } },
  { timestamps: true, minimize: false },
);
export const PortfolioContent =
  mongoose.models.PortfolioContent || mongoose.model("PortfolioContent", PortfolioContentSchema);
