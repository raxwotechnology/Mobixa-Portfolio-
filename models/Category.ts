import mongoose, { Schema, type Model } from "mongoose";

export interface CategoryDoc {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  displayOrder: number;
  isVisible: boolean;
}

const CategorySchema = new Schema<CategoryDoc>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },
    displayOrder: { type: Number, default: 0 },
    isVisible: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Category: Model<CategoryDoc> =
  mongoose.models.Category || mongoose.model<CategoryDoc>("Category", CategorySchema);
