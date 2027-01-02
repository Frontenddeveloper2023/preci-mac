import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const UPLOADS_DIR = path.join(process.cwd(), "uploads");

const EXT_TO_MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".avif": "image/avif",
};

const SAFE_FILENAME_RE = /^[a-zA-Z0-9._-]+$/;

export async function GET(_request, context) {
  try {
    const params = await context.params;
    const rawName = String(params?.filename || "");

    if (
      !rawName ||
      rawName.includes("..") ||
      !SAFE_FILENAME_RE.test(rawName) ||
      path.basename(rawName) !== rawName
    ) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const ext = path.extname(rawName).toLowerCase();
    const contentType = EXT_TO_MIME[ext];
    if (!contentType) {
      return new NextResponse("Not Found", { status: 404 });
    }

    const filePath = path.join(UPLOADS_DIR, rawName);
    const data = await readFile(filePath);
    const etag = `"${rawName}-${data.byteLength}"`;

    if (_request.headers.get("if-none-match") === etag) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: etag,
          "Cache-Control": "public, max-age=31536000, immutable",
        },
      });
    }

    return new NextResponse(data, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Length": String(data.byteLength),
        ETag: etag,
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error?.code === "ENOENT") {
      return new NextResponse("Not Found", { status: 404 });
    }
    console.error("[GET /api/uploads/[filename]] Failed:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}

