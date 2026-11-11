import mongoose, { Schema, type Model } from "mongoose";

export interface LoginAttemptDoc {
  key: string;
  count: number;
  windowStart: Date;
  blockedUntil: Date | null;
  expiresAt: Date;
}

const LoginAttemptSchema = new Schema<LoginAttemptDoc>({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  windowStart: { type: Date, default: () => new Date() },
  blockedUntil: { type: Date, default: null },
  // Mongo removes the record automatically after this time.
  expiresAt: { type: Date, required: true, index: { expireAfterSeconds: 0 } },
});

export const LoginAttempt: Model<LoginAttemptDoc> =
  mongoose.models.LoginAttempt || mongoose.model<LoginAttemptDoc>("LoginAttempt", LoginAttemptSchema);
