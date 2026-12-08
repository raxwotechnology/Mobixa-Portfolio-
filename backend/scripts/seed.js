/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Creates the first admin account and the default content. Safe to run more than once.
// Usage: npm run seed
import path from "node:path";
import { config } from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { Admin } from "../models/Admin.js";
import { Project } from "../models/Project.js";
import { Settings } from "../models/Settings.js";
import { Category } from "../models/Category.js";
import { DEFAULT_CATEGORY_NAMES, DEFAULT_PROJECT, DEFAULT_SETTINGS } from "../lib/defaults.js";
import { slugify } from "../lib/media-utils.js";
config({ path: path.join(import.meta.dirname, "..", ".env") });
async function main() {
  const uri = process.env.MONGODB_URI;
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  const name = process.env.ADMIN_NAME?.trim() || "Admin";
  if (!uri) throw new Error("MONGODB_URI is missing. Fill in .env.local first.");
  if (!email || !password) throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD are required in .env.local.");
  if (password.length < 12) throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin ${email} already exists. Leaving the password unchanged.`);
  } else {
    await Admin.create({ name, email, passwordHash: await bcrypt.hash(password, 12) });
    console.log(`Created admin ${email}.`);
  }
  if (!(await Project.exists({ slug: "mobixa" }))) {
    await Project.create({ slug: "mobixa", ...DEFAULT_PROJECT });
    console.log("Created the default Mobixa project content.");
  }
  if (!(await Settings.exists({ key: "main" }))) {
    await Settings.create({ key: "main", ...DEFAULT_SETTINGS, contactEmail: email, ownerName: name });
    console.log("Created default site settings.");
  }
  if ((await Category.countDocuments()) === 0) {
    await Category.insertMany(
      DEFAULT_CATEGORY_NAMES.map((n, i) => ({ name: n, slug: slugify(n), displayOrder: i, isVisible: true })),
    );
    console.log("Created default gallery categories.");
  }
  await mongoose.disconnect();
  console.log("Done. Start the app with `npm run dev` and sign in at /admin/login.");
}
main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
