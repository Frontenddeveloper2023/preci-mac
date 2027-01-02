import { unlink } from "fs/promises";
import path from "path";

export const UPLOADS_DIR = path.join(process.cwd(), "uploads");

/**
 * Safely extract filename from an uploaded image URL like `/api/uploads/foo.webp`
 * or `/preci-mac/api/uploads/foo.webp`. Returns null if invalid or unsafe.
 */
export function extractUploadFilename(url) {
  if (!url || typeof url !== "string") return null;

  const clean = url.split("?")[0].split("#")[0];
  const marker = "/api/uploads/";
  const idx = clean.indexOf(marker);
  if (idx === -1) return null;

  const rawName = clean.slice(idx + marker.length);
  if (!rawName || rawName.includes("/") || rawName.includes("\\")) return null;

  let decoded;
  try {
    decoded = decodeURIComponent(rawName);
  } catch {
    return null;
  }

  const base = path.basename(decoded);
  if (!base || base !== decoded || base === "." || base === "..") return null;
  return base;
}

/**
 * Safely delete a previously uploaded file inside `uploads/`.
 * Ignores non-upload URLs and already-missing files.
 */
export async function deleteUploadedFile(url) {
  const filename = extractUploadFilename(url);
  if (!filename) return false;

  const resolved = path.resolve(UPLOADS_DIR, filename);
  const resolvedRoot = path.resolve(UPLOADS_DIR) + path.sep;
  if (!resolved.startsWith(resolvedRoot)) return false;

  try {
    await unlink(resolved);
    return true;
  } catch (err) {
    if (err?.code === "ENOENT") return false;
    console.error("[deleteUploadedFile] Failed to remove file:", filename, err);
    return false;
  }
}

/**
 * Recursively collect all `/api/uploads/...` URLs from any plain object/array.
 */
export function collectUploadUrls(value, out = new Set()) {
  if (!value) return out;
  if (typeof value === "string") {
    if (extractUploadFilename(value)) out.add(value);
    return out;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectUploadUrls(item, out);
    return out;
  }
  if (typeof value === "object") {
    // Avoid recursing into Mongoose ObjectIds / Dates / Buffers
    if (value instanceof Date || Buffer.isBuffer(value)) return out;
    if (typeof value.toObject === "function") {
      return collectUploadUrls(value.toObject(), out);
    }
    for (const key of Object.keys(value)) {
      if (key === "_id" || key === "__v") continue;
      collectUploadUrls(value[key], out);
    }
  }
  return out;
}

/**
 * Delete any uploaded files that existed in `oldValue` but are no longer in `newValue`.
 * Call this ONLY AFTER the database update/delete has succeeded.
 */
export async function cleanupRemovedUploadFiles(oldValue, newValue) {
  const oldUrls = collectUploadUrls(oldValue);
  if (oldUrls.size === 0) return;
  const newUrls = collectUploadUrls(newValue);

  const tasks = [];
  for (const url of oldUrls) {
    if (!newUrls.has(url)) {
      tasks.push(deleteUploadedFile(url));
    }
  }
  if (tasks.length > 0) {
    await Promise.allSettled(tasks);
  }
}
