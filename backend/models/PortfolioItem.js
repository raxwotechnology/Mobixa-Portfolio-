/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import mongoose, { Schema } from "mongoose";
// One collection for everything the admin can add to the home page. Existing MongoDB image data
// remains supported while new image uploads are stored in Cloudinary.
const PortfolioItemSchema = new Schema(
  {
    kind: { type: String, required: true, enum: ["client", "gallery", "testimonial", "video", "voice", "screen"], index: true },
    title: String,
    name: String,
    shop: String,
    text: String,
    rating: Number,
    device: { type: String, enum: ["pc", "tab", "mobile"] },
    galleryType: { type: String, enum: ["system", "shop"] },
    youtube: String,
    steps: [String],
    image: {
      data: Buffer,
      contentType: String,
      url: String,
      publicId: String,
      resourceType: String,
    },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);
export const PortfolioItem =
  mongoose.models.PortfolioItem || mongoose.model("PortfolioItem", PortfolioItemSchema);
