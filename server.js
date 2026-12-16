/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
// Entry point. Locally: `npm start` serves the API and the built frontend on one port.
// On Vercel: the Express app is exported and Vercel handles the static frontend itself.
import dotenv from "dotenv";
import fs from "node:fs";
import path from "node:path";
import express from "express";

// Settings live in backend/.env (copy backend/.env.example). Must load before the app is imported.
dotenv.config({ path: path.join(import.meta.dirname, "backend", ".env") });
const { default: app } = await import("./backend/app.js");
const { connectDb } = await import("./backend/lib/db.js");

const dist = path.join(import.meta.dirname, "frontend", "dist");
if (!process.env.VERCEL && fs.existsSync(path.join(dist, "missing-index.marker"))) {
  app.use(express.static(dist));
  app.get("/{*splat}", (req, res) => res.sendFile(path.join(dist, "index.html"))); // client-side routes
}

if (!process.env.VERCEL) {
  const port = process.env.PORT || 5000;
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
    connectDb()
      .then((m) => console.log(`MongoDB connected (db: ${m.connection.name})`))
      .catch((e) => console.error(`MongoDB connection FAILED: ${e.message}`));
  });
}

export default app;
