import { NextResponse } from "next/server";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import crypto from "crypto";
import { withBasePath } from "@/lib/basePath";
import { verifyAdminRequest } from "@/lib/auth";

export const runtime = "nodejs";

const UPLOADS_DIR = path.join(process.cwd(), "uploads");
const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

const MIME_TO_EXT = {
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

function sanitizeBaseName(name) {
  return String(name || "image")
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "image";
}

export async function POST(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const contentType = request.headers.get("content-type") || "";
    let buffer;
    let ext = ".png";
    let baseName = "image";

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
          { success: false, message: "Unsupported image format. Use JPG, PNG, WebP, GIF, or AVIF." },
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
      baseName = sanitizeBaseName(file.name);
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
          { success: false, message: "Unsupported image format." },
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
      baseName = sanitizeBaseName(body?.filename);
    } else {
      return NextResponse.json(
        { success: false, message: "Unsupported request type." },
        { status: 415 }
      );
    }

    await mkdir(UPLOADS_DIR, { recursive: true });
    const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;
    const filename = `${baseName}-${uniqueSuffix}${ext}`;
    const filePath = path.join(UPLOADS_DIR, filename);

    await writeFile(filePath, buffer);

    return NextResponse.json({
      success: true,
      url: withBasePath(`/api/uploads/${filename}`),
      filename,
    });
  } catch (error) {
    console.error("[POST /api/upload] Failed:", error);
    return NextResponse.json(
      { success: false, message: "Unable to upload image right now." },
      { status: 500 }
    );
  }
}

