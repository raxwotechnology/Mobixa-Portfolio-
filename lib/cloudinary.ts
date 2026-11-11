import { v2 as cloudinary } from "cloudinary";
import { ALLOWED_IMAGE_FORMATS, ALLOWED_VIDEO_FORMATS, MAX_IMAGE_BYTES, MAX_VIDEO_BYTES } from "./types";
import { ApiError } from "./api";

export const cloudinaryReady = () =>
  Boolean(process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_API_KEY && process.env.CLOUDINARY_API_SECRET);

export const uploadFolder = () => process.env.CLOUDINARY_FOLDER || "mobixa-portfolio";

function configure() {
  if (!cloudinaryReady()) {
    throw new ApiError(503, "Cloudinary is not configured. Add the CLOUDINARY_* values to your environment.");
  }
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

/** Creates a short-lived signature so the browser can upload straight to Cloudinary. */
export function signUpload(kind: "image" | "video") {
  configure();
  const timestamp = Math.round(Date.now() / 1000);
  const folder = uploadFolder();
  const allowed_formats = (kind === "image" ? ALLOWED_IMAGE_FORMATS : ALLOWED_VIDEO_FORMATS).join(",");
  const signature = cloudinary.utils.api_sign_request(
    { allowed_formats, folder, timestamp },
    process.env.CLOUDINARY_API_SECRET as string
  );
  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${process.env.CLOUDINARY_CLOUD_NAME}/${kind}/upload`,
    apiKey: process.env.CLOUDINARY_API_KEY as string,
    timestamp,
    folder,
    allowedFormats: allowed_formats,
    signature,
    maxBytes: kind === "image" ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES,
  };
}

export interface VerifiedAsset {
  url: string;
  bytes: number;
  format: string;
}

/** Asks Cloudinary what was actually uploaded, then enforces format and size limits. */
export async function verifyAsset(publicId: string, kind: "image" | "video"): Promise<VerifiedAsset> {
  configure();
  if (!publicId.startsWith(`${uploadFolder()}/`)) {
    throw new ApiError(400, "That file is not in the portfolio upload folder");
  }
  let info: { secure_url: string; bytes: number; format: string };
  try {
    info = (await cloudinary.api.resource(publicId, { resource_type: kind })) as typeof info;
  } catch {
    throw new ApiError(400, "Cloudinary could not find that upload. Please upload it again.");
  }
  const allowed: readonly string[] = kind === "image" ? ALLOWED_IMAGE_FORMATS : ALLOWED_VIDEO_FORMATS;
  const max = kind === "image" ? MAX_IMAGE_BYTES : MAX_VIDEO_BYTES;
  if (!allowed.includes(info.format.toLowerCase()) || info.bytes > max) {
    await destroyAsset(publicId, kind).catch(() => undefined);
    throw new ApiError(
      400,
      !allowed.includes(info.format.toLowerCase())
        ? `Unsupported file type. Allowed: ${allowed.join(", ").toUpperCase()}`
        : `File is too large. Maximum is ${Math.round(max / 1024 / 1024)} MB`
    );
  }
  return { url: info.secure_url, bytes: info.bytes, format: info.format };
}

export async function destroyAsset(publicId: string, kind: "image" | "video"): Promise<void> {
  configure();
  const res = (await cloudinary.uploader.destroy(publicId, { resource_type: kind, invalidate: true })) as {
    result: string;
  };
  if (res.result !== "ok" && res.result !== "not found") throw new Error(`Cloudinary destroy: ${res.result}`);
}

export function videoPoster(publicId: string): string {
  configure();
  return cloudinary.url(publicId, {
    resource_type: "video",
    format: "jpg",
    secure: true,
    transformation: [{ start_offset: "0", width: 1280, crop: "limit", quality: "auto" }],
  });
}
