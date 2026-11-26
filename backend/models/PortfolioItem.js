import mongoose, { Schema } from "mongoose";
// One collection for everything the admin can add to the home page. Images live in the document
// itself because Vercel's filesystem is read-only (shortcut: ~2 MB cap per image, move to object storage if it grows).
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
    image: { data: Buffer, contentType: String },
    displayOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);
export const PortfolioItem =
  mongoose.models.PortfolioItem || mongoose.model("PortfolioItem", PortfolioItemSchema);
