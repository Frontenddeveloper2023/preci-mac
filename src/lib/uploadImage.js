import { withBasePath } from "@/lib/basePath";

const WEBP_QUALITY = 0.82;
const MAX_IMAGE_DIMENSION = 1600;
const SKIP_CONVERT_TYPES = new Set(["image/gif", "image/svg+xml"]);

/**
 * Convert an image File to WebP in the browser using HTML5 Canvas.
 * Resizes images larger than `maxDimension` to keep file sizes small for fast loading & SEO.
 * Falls back to the original file if conversion isn't supported or doesn't reduce size.
 */
export async function convertImageToWebP(
  file,
  { quality = WEBP_QUALITY, maxDimension = MAX_IMAGE_DIMENSION } = {}
) {
  if (
    typeof window === "undefined" ||
    !file ||
    !file.type?.startsWith("image/") ||
    SKIP_CONVERT_TYPES.has(file.type.toLowerCase())
  ) {
    return file;
  }

  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    let { width, height } = bitmap;

    if (!width || !height) return file;

    const scale = Math.min(1, maxDimension / Math.max(width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) return file;

    ctx.drawImage(bitmap, 0, 0, width, height);

    const webpBlob = await new Promise((resolve) =>
      canvas.toBlob((blob) => resolve(blob), "image/webp", quality)
    );

    if (!webpBlob || webpBlob.type !== "image/webp") {
      return file;
    }

    // If it's already WebP and wasn't resized, keep whichever is smaller
    if (file.type === "image/webp" && scale === 1 && webpBlob.size >= file.size) {
      return file;
    }

    const baseName = (file.name || "image").replace(/\.[^.]+$/, "");
    return new File([webpBlob], `${baseName}.webp`, {
      type: "image/webp",
      lastModified: Date.now(),
    });
  } catch {
    return file;
  } finally {
    bitmap?.close?.();
  }
}

export async function uploadImageFile(file, options = {}) {
  if (!file) {
    throw new Error("No file selected.");
  }

  const { oldUrl, prefix, convertToWebP = true, quality, maxDimension } = options;
  const finalFile = convertToWebP
    ? await convertImageToWebP(file, { quality, maxDimension })
    : file;

  const formData = new FormData();
  formData.append("file", finalFile);
  if (oldUrl) formData.append("oldUrl", oldUrl);
  if (prefix) formData.append("prefix", prefix);

  const response = await fetch(withBasePath("/api/upload"), {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data?.success || !data?.url) {
    throw new Error(data?.message || "Image upload failed.");
  }

  return data.url;
}

export async function deleteImageFile(url) {
  if (!url || typeof url !== "string" || !url.includes("/api/uploads/")) {
    return false;
  }

  try {
    const response = await fetch(withBasePath("/api/upload"), {
      method: "DELETE",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });
    const data = await response.json().catch(() => ({}));
    return Boolean(response.ok && data?.success && data?.removed);
  } catch {
    return false;
  }
}
