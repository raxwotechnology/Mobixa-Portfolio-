import { Router } from "express";
import multer from "multer";
import { z } from "zod";
import { ApiError, isObjectId, parseBody } from "../lib/api.js";
import { connectDb, hasDb } from "../lib/db.js";
import { logActivity } from "../lib/activity.js";
import { parseVideoUrl } from "../lib/media-utils.js";
import { PortfolioItem } from "../models/PortfolioItem.js";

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
  youtube: d.youtube,
  steps: d.steps ?? [],
  imageUrl: d.image?.contentType ? `/api/portfolio/image/${d._id}` : "",
});

// ---- public: what the home page shows, and the stored images
export const publicRouter = Router();

publicRouter.get("/portfolio", async (req, res) => {
  if (!hasDb()) return res.json({ items: [] });
  try {
    await connectDb();
    const docs = await PortfolioItem.find().select("-image.data").sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json({ items: docs.map(toDTO) });
  } catch (err) {
    console.error("[portfolio]", err.message);
    res.json({ items: [] }); // the page falls back to its built-in content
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
]);

router.post("/", receive, async (req, res) => {
  const body = parseBody(req, schema);
  const doc = { ...body };
  if (body.kind === "client" || body.kind === "gallery") {
    const type = req.file ? sniffImage(req.file.buffer) : null;
    if (!type) throw new ApiError(400, "Choose a JPG, PNG or WebP image");
    doc.image = { data: req.file.buffer, contentType: type };
  }
  if (body.youtube) doc.youtube = parseVideoUrl(body.youtube).externalId;
  if (body.kind === "video") doc.steps = (body.steps ?? "").split("\n").map((x) => x.trim()).filter(Boolean).slice(0, 6);

  await connectDb();
  const last = await PortfolioItem.findOne().sort({ displayOrder: -1 }).select("displayOrder").lean();
  doc.displayOrder = (last?.displayOrder ?? -1) + 1;
  const saved = await PortfolioItem.create(doc);
  await logActivity(req.admin.email, "portfolio-created", "portfolio", String(saved._id), `${body.kind}: ${body.title ?? body.name}`);
  res.status(201).json({ item: toDTO(saved.toObject()) });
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
