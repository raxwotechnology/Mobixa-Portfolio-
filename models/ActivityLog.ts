import mongoose, { Schema, type Model } from "mongoose";

export interface ActivityDoc {
  _id: mongoose.Types.ObjectId;
  adminEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  detail: string;
  createdAt: Date;
}

const ActivitySchema = new Schema<ActivityDoc>(
  {
    adminEmail: { type: String, default: "" },
    action: { type: String, required: true, index: true },
    resourceType: { type: String, default: "" },
    resourceId: { type: String, default: "" },
    detail: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);
ActivitySchema.index({ createdAt: -1 });

export const ActivityLog: Model<ActivityDoc> =
  mongoose.models.ActivityLog || mongoose.model<ActivityDoc>("ActivityLog", ActivitySchema);
