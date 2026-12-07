import {
  ALLOWED_IMAGE_FORMATS,
  ALLOWED_VIDEO_FORMATS,
  MAX_IMAGE_BYTES,
  MAX_VIDEO_BYTES,
} from "@/lib/constants";
import { api } from "@/lib/client-api";
import { formatBytes } from "@/lib/media-utils";
/** Returns an error message if the file is not allowed, otherwise the kind of upload. */
export function checkFile(file) {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (ALLOWED_IMAGE_FORMATS.includes(ext)) {
    if (file.size > MAX_IMAGE_BYTES)
      return {
        error: `${file.name} is ${formatBytes(file.size)}. Images can be up to ${formatBytes(MAX_IMAGE_BYTES)}.`,
      };
    return { kind: "image" };
  }
  if (ALLOWED_VIDEO_FORMATS.includes(ext)) {
    if (file.size > MAX_VIDEO_BYTES)
      return {
        error: `${file.name} is ${formatBytes(file.size)}. Videos can be up to ${formatBytes(MAX_VIDEO_BYTES)}.`,
      };
    return { kind: "video" };
  }
  return { error: `${file.name}: only JPG, PNG, WebP images and MP4, WebM videos are allowed.` };
}
/** Uploads directly to Cloudinary using a short-lived signature from the authenticated server. */
export async function uploadFile(file, title, onProgress) {
  const type = checkFile(file);
  if ("error" in type) throw new Error(type.error);
  const signed = await api("/api/admin/media/upload-signature", {
    body: { type: type.kind },
  });
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", signed.apiKey);
  form.append("timestamp", String(signed.timestamp));
  form.append("signature", signed.signature);
  form.append("allowed_formats", signed.allowed_formats);
  form.append("overwrite", String(signed.overwrite));
  form.append("public_id", signed.public_id);

  const uploaded = await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(
      "POST",
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(signed.cloudName)}/${signed.resourceType}/upload`,
    );
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onerror = () => reject(new Error("Upload failed. Check your connection and try again."));
    xhr.onabort = () => reject(new Error("Upload was cancelled."));
    xhr.onload = () => {
      let data = null;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        reject(new Error("Cloudinary returned an invalid response."));
        return;
      }
      if (xhr.status >= 200 && xhr.status < 300 && data?.public_id) resolve(data);
      else reject(new Error(data?.error?.message || "Cloudinary rejected the upload."));
    };
    xhr.send(form);
  });

  onProgress(99);
  const result = await api("/api/admin/media/upload", {
    body: {
      type: type.kind,
      title,
      originalFilename: file.name,
      upload: {
        public_id: uploaded.public_id,
        secure_url: uploaded.secure_url,
        resource_type: uploaded.resource_type,
        format: uploaded.format,
        bytes: uploaded.bytes,
        version: uploaded.version,
        signature: uploaded.signature,
      },
    },
  });
  onProgress(100);
  return result.media;
}
