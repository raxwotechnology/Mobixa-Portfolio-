import { ALLOWED_IMAGE_FORMATS, ALLOWED_VIDEO_FORMATS, MAX_IMAGE_BYTES, MAX_VIDEO_BYTES } from "@/lib/types";
import { api } from "@/lib/client-api";
import { formatBytes } from "@/lib/media-utils";

interface Signature {
  uploadUrl: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  allowedFormats: string;
  signature: string;
  maxBytes: number;
}

export type UploadKind = "image" | "video";

/** Returns an error message if the file is not allowed, otherwise the kind of upload. */
export function checkFile(file: File): { kind: UploadKind } | { error: string } {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if ((ALLOWED_IMAGE_FORMATS as readonly string[]).includes(ext)) {
    if (file.size > MAX_IMAGE_BYTES) return { error: `${file.name} is ${formatBytes(file.size)}. Images can be up to ${formatBytes(MAX_IMAGE_BYTES)}.` };
    return { kind: "image" };
  }
  if ((ALLOWED_VIDEO_FORMATS as readonly string[]).includes(ext)) {
    if (file.size > MAX_VIDEO_BYTES) return { error: `${file.name} is ${formatBytes(file.size)}. Videos can be up to ${formatBytes(MAX_VIDEO_BYTES)}.` };
    return { kind: "video" };
  }
  return { error: `${file.name}: only JPG, PNG, WebP images and MP4, WebM videos are allowed.` };
}

/** Uploads straight to Cloudinary with a server-issued signature, reporting progress 0..100. */
export async function uploadToCloudinary(file: File, kind: UploadKind, onProgress: (pct: number) => void): Promise<string> {
  const sig = await api<Signature>("/api/admin/media/upload", { body: { kind } });
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", sig.apiKey);
  form.append("timestamp", String(sig.timestamp));
  form.append("signature", sig.signature);
  form.append("folder", sig.folder);
  form.append("allowed_formats", sig.allowedFormats);

  return new Promise<string>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", sig.uploadUrl);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("Upload failed. Check your connection and try again."));
    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText) as { public_id?: string; error?: { message?: string } };
        if (xhr.status >= 200 && xhr.status < 300 && data.public_id) resolve(data.public_id);
        else reject(new Error(data.error?.message || "Cloudinary rejected the upload."));
      } catch {
        reject(new Error("Unexpected response from Cloudinary."));
      }
    };
    xhr.send(form);
  });
}
