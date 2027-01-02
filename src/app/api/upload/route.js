import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { createRequire } from "module";
import { withBasePath } from "@/lib/basePath";
import { verifyAdminRequest } from "@/lib/auth";
import { UPLOADS_DIR, deleteUploadedFile, extractUploadFilename } from "@/lib/serverUploads";

export const runtime = "nodejs";

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB
const MAX_WIDTH = 1600;
const WEBP_QUALITY = 82;

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

const require = createRequire(import.meta.url);
let cachedSharp;
function getSharp() {
  if (cachedSharp !== undefined) return cachedSharp;
  try {
    cachedSharp = require("sharp");
  } catch {
    cachedSharp = null;
  }
  return cachedSharp;
}

/**
 * If `sharp` is available on the server, resize & convert any uploaded image
 * (except animated GIFs) to optimized WebP for fast loading & SEO.
 */
async function optimizeToWebP(buffer, currentExt) {
  if (currentExt === ".gif") {
    return { buffer, ext: currentExt };
  }
  const sharp = getSharp();
  if (!sharp) {
    return { buffer, ext: currentExt };
  }
  try {
    const webpBuffer = await sharp(buffer)
      .rotate()
      .resize({ width: MAX_WIDTH, height: MAX_WIDTH, fit: "inside", withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 4 })
      .toBuffer();
    return { buffer: webpBuffer, ext: ".webp" };
  } catch (err) {
    console.warn("[POST /api/upload] WebP conversion skipped:", err?.message);
    return { buffer, ext: currentExt };
  }
}

function sanitizePrefix(name) {
  return (
    String(name || "precimac")
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 32) || "precimac"
  );
}

export async function POST(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const contentType = request.headers.get("content-type") || "";
    let buffer;
    let ext = ".png";
    let prefix = "precimac";
    let oldUrl = "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await request.formData();
      const file = formData.get("file");

      if (!file || typeof file === "string") {
        return NextResponse.json(
          { success: false, message: "No image file provided." },
          { status: 400 }
        );
      }

      const mime = (file.type || "").toLowerCase();
      if (!MIME_TO_EXT[mime]) {
        return NextResponse.json(
          {
            success: false,
            message: "Unsupported image format. Use JPG, PNG, WebP, GIF, or AVIF.",
          },
          { status: 400 }
        );
      }

      if (file.size > MAX_SIZE_BYTES) {
        return NextResponse.json(
          { success: false, message: "Image size must be 10MB or smaller." },
          { status: 400 }
        );
      }

      ext = MIME_TO_EXT[mime];
      const customPrefix = formData.get("prefix");
      prefix = sanitizePrefix(
        typeof customPrefix === "string" && customPrefix.trim()
          ? customPrefix
          : "precimac"
      );
      const rawOldUrl = formData.get("oldUrl");
      oldUrl = typeof rawOldUrl === "string" ? rawOldUrl.trim() : "";

      const arrayBuffer = await file.arrayBuffer();
      buffer = Buffer.from(arrayBuffer);
    } else if (contentType.includes("application/json")) {
      const body = await request.json();
      const dataUrl = String(body?.dataUrl || "");
      const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);

      if (!match) {
        return NextResponse.json(
          { success: false, message: "Invalid image data." },
          { status: 400 }
        );
      }

      const mime = match[1].toLowerCase();
      if (!MIME_TO_EXT[mime]) {
        return NextResponse.json(
          {
            success: false,
            message: "Unsupported image format. Use JPG, PNG, WebP, GIF, or AVIF.",
          },
          { status: 400 }
        );
      }

      buffer = Buffer.from(match[2], "base64");
      if (buffer.length > MAX_SIZE_BYTES) {
        return NextResponse.json(
          { success: false, message: "Image size must be 10MB or smaller." },
          { status: 400 }
        );
      }

      ext = MIME_TO_EXT[mime];
      prefix = sanitizePrefix(body?.prefix || "precimac");
      oldUrl = typeof body?.oldUrl === "string" ? body.oldUrl.trim() : "";
    } else {
      return NextResponse.json(
        { success: false, message: "Unsupported request type." },
        { status: 415 }
      );
    }

    const optimized = await optimizeToWebP(buffer, ext);
    buffer = optimized.buffer;
    ext = optimized.ext;

    await mkdir(UPLOADS_DIR, { recursive: true });
    // Always rename uploaded files cleanly (SEO-friendly kebab-case prefix, no raw client filenames)
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
    const filename = `${prefix}-${uniqueSuffix}${ext}`;
    const filePath = path.join(UPLOADS_DIR, filename);

    await writeFile(filePath, buffer);

    // Note: old file deletion happens ONLY after DB save/delete succeeds
    // so Cancel/Reset in admin never breaks live images.

    return NextResponse.json({
      success: true,
      url: withBasePath(`/api/uploads/${filename}`),
      filename,
      format: ext.replace(".", ""),
      size: buffer.length,
    });
  } catch (error) {
    console.error("[POST /api/upload] Failed:", error);
    return NextResponse.json(
      { success: false, message: "Unable to upload image right now." },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => ({}));
    const url = typeof body?.url === "string" ? body.url.trim() : "";
    if (!url) {
      return NextResponse.json(
        { success: false, message: "No image URL provided." },
        { status: 400 }
      );
    }

    const removed = await deleteUploadedFile(url);
    return NextResponse.json({ success: true, removed });
  } catch (error) {
    console.error("[DELETE /api/upload] Failed:", error);
    return NextResponse.json(
      { success: false, message: "Unable to delete image right now." },
      { status: 500 }
    );
  }
}
