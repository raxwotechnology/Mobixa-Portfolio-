import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { ApiError, isObjectId, parseBody } from "../lib/api.js";
import { connectDb, hasDb } from "../lib/db.js";
import { logActivity } from "../lib/activity.js";
import { parseVideoUrl } from "../lib/media-utils.js";
import { PortfolioItem } from "../models/PortfolioItem.js";
import { PortfolioContent } from "../models/PortfolioContent.js";

const MAX_BYTES = 2 * 1024 * 1024;

const toDTO = (d) => ({
  id: String(d._id),
  kind: d.kind,
  title: d.title,
  name: d.name,
  shop: d.shop,
  text: d.text,
  rating: d.rating,
  galleryType: d.galleryType,
  device: d.device,
  youtube: d.youtube,
  steps: d.steps ?? [],
  imageUrl: d.image?.contentType ? `/api/portfolio/image/${d._id}` : "",
});

// ---- public: what the home page shows, and the stored images
export const publicRouter = Router();

publicRouter.get("/portfolio", async (req, res) => {
  if (!hasDb()) return res.json({ items: [], content: {} });
  try {
    await connectDb();
    const docs = await PortfolioItem.find().select("-image.data").sort({ displayOrder: 1, createdAt: 1 }).lean();
    const stored = await PortfolioContent.findOne({ key: "main" }).lean();
    res.json({ items: docs.map(toDTO), content: stored?.sections ?? {} });
  } catch (err) {
    console.error("[portfolio]", err.message);
    res.json({ items: [], content: {} }); // the page falls back to its built-in content
  }
});

publicRouter.get("/portfolio/image/:id", async (req, res) => {
  if (!isObjectId(req.params.id)) throw new ApiError(404, "Not found");
  await connectDb();
  const doc = await PortfolioItem.findById(req.params.id).select("image").lean();
  if (!doc?.image?.data) throw new ApiError(404, "Not found");
  res.set({ "Content-Type": doc.image.contentType, "Cache-Control": "public, max-age=86400" });
  res.send(Buffer.from(doc.image.data.buffer ?? doc.image.data));
});

// ---- admin
const router = Router();

const uploader = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_BYTES, files: 1 } }).single("file");
const receive = (req, res, next) =>
  uploader(req, res, (err) => {
    if (!err) return next();
    next(err instanceof multer.MulterError ? new ApiError(400, err.code === "LIMIT_FILE_SIZE" ? "Image must be 2 MB or smaller" : err.message) : err);
  });

/** Content type from the file's first bytes, never from what the browser claims. SVG is refused on purpose. */
function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg";
  if (buf.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return "image/png";
  if (buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP") return "image/webp";
  return null;
}

const s = (max) => z.string().trim().min(1, "Fill in every field").max(max);
const yt = z.string().trim().refine((v) => parseVideoUrl(v)?.source === "youtube", "Use a YouTube link");
const schema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("client"), name: s(80) }),
  z.object({ kind: z.literal("gallery"), title: s(80), galleryType: z.enum(["system", "shop"]) }),
  z.object({ kind: z.literal("testimonial"), name: s(80), shop: s(80), rating: z.coerce.number().int().min(1).max(5), text: s(400) }),
  z.object({ kind: z.literal("video"), title: s(100), youtube: yt, steps: z.string().max(600).optional() }),
  z.object({ kind: z.literal("voice"), name: s(80), shop: s(80), youtube: yt }),
  z.object({ kind: z.literal("screen"), title: s(60), device: z.enum(["pc", "tab", "mobile"]) }),
]);

router.post("/", receive, async (req, res) => {
  const body = parseBody(req, schema);
  const doc = { ...body };
  if (body.kind === "client" || body.kind === "gallery" || body.kind === "screen") {
    const type = req.file ? sniffImage(req.file.buffer) : null;
    if (!type) throw new ApiError(400, "Choose a JPG, PNG or WebP image");
    doc.image = { data: req.file.buffer, contentType: type };
  }
  if (body.youtube) doc.youtube = parseVideoUrl(body.youtube).externalId;
  if (body.kind === "video") doc.steps = (body.steps ?? "").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 6);

  await connectDb();
  // One screenshot per module and device: a new upload replaces the old one.
  if (body.kind === "screen") await PortfolioItem.deleteMany({ kind: "screen", title: body.title, device: body.device });
  const last = await PortfolioItem.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
  doc.displayOrder = (last?.displayOrder ?? -1) + 1;
  const saved = await PortfolioItem.create(doc);
  await logActivity(req.admin.email, "portfolio-created", "portfolio", String(saved._id), `${body.kind}: ${body.title ?? body.name}`);
  res.status(201).json({ item: toDTO(saved.toObject()) });
});

// ---- editable text sections (prices, plans, stats, ...). Shapes are checked so a bad save cannot break the page.
const str = z.string().max(600);
const tuple3 = z.tuple([str, str, str]);
const num = z.number().min(0).max(100000000).nullable();
export const SECTIONS = {
  brand: z.object({ name: str, tagline: str, company: str, whatsapp: str, email: str, phone: str, address: str }),
  hero: z.object({ headline: str, sub: str }),
  stats: z.array(tuple3).max(8),
  plans: z
    .array(z.object({ id: str, emoji: str, name: str, lkr: num, usd: num, for: str, features: z.array(str).max(20), popular: z.boolean().optional() }))
    .max(6),
  compare: z.array(z.array(z.union([str, z.boolean()])).min(2).max(8)).max(40),
  why: z.array(tuple3).max(12),
  stack: z.array(z.object({ group: str, items: z.array(z.tuple([str, str])).max(12) })).max(8),
  about: z.object({ about: z.string().max(2000), values: z.array(tuple3).max(6), websites: z.array(z.object({ name: str, url: str })).max(4) }),
  roles: z
    .array(
      z.object({
        id: str, emoji: str, name: str, intro: str,
        modules: z.array(z.object({ emoji: str, title: str, shot: str, desc: str, subtopics: z.array(str).max(10), steps: z.array(str).max(8) })).max(12),
      }),
    )
    .max(10),
};
const sectionOf = (req) => {
  if (!Object.hasOwn(SECTIONS, req.params.section)) throw new ApiError(404, "Unknown section");
  return req.params.section;
};

router.put("/content/:section", async (req, res) => {
  const name = sectionOf(req);
  const data = SECTIONS[name].parse(req.body?.data);
  await connectDb();
  await PortfolioContent.updateOne({ key: "main" }, { $set: { [`sections.${name}`]: data } }, { upsert: true });
  await logActivity(req.admin.email, "portfolio-content-saved", "portfolio", name, name);
  res.json({ ok: true });
});

// Back to the built-in default for that section.
router.delete("/content/:section", async (req, res) => {
  const name = sectionOf(req);
  await connectDb();
  await PortfolioContent.updateOne({ key: "main" }, { $unset: { [`sections.${name}`]: "" } });
  await logActivity(req.admin.email, "portfolio-content-reset", "portfolio", name, name);
  res.json({ ok: true });
});

router.delete("/:id", async (req, res) => {
  if (!isObjectId(req.params.id)) throw new ApiError(404, "Not found");
  await connectDb();
  const doc = await PortfolioItem.findByIdAndDelete(req.params.id).select("kind title name").lean();
  if (!doc) throw new ApiError(404, "Not found");
  await logActivity(req.admin.email, "portfolio-deleted", "portfolio", req.params.id, `${doc.kind}: ${doc.title ?? doc.name}`);
  res.json({ ok: true });
});

export default router;
