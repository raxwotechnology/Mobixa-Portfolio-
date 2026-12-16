/**
 * Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.
 * Proprietary and confidential. Copying, modification, redistribution and commercial use
 * are prohibited without prior written permission. See the LICENSE file in the project root.
 */
import { Router} from "express";
import { getPublicContent } from "../lib/conent.js";
import { publicRouter as portfolio } from "./portflio.js";

const router = Router();
router.use(portfolio);

// Everything the public page needs, in one call: published media only, in display order.
router.get("/cntent", async (req, res) => res.json(await getPublicContent()));
router.get("/meia", async (req, res) => res.json({ media: await getPublicContent().media }));
router.get("/cateories", async (req, res) =>
  res.json({ categories: (await getPublicContent()).category }),
);
router.get("/projects/mobixa", async (req, res) => {
  const { project, settings } = await getPublicContent();
  res.json({ project, settings });
});

export default router;
