export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/svg+xml",
];

export const ALLOWED_VIDEO_TYPES = ["video/mp4", "video/webm"];

export const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
export const MAX_VIDEO_SIZE_BYTES = 50 * 1024 * 1024; // 50 MB

/**
 * Validate uploaded file MIME type and size.
 */
export function validateUploadFile(file, kind = "image") {
  if (!file) {
    return { valid: false, message: "No file provided." };
  }

  const allowedTypes =
    kind === "video" ? ALLOWED_VIDEO_TYPES : ALLOWED_IMAGE_TYPES;
  const maxSize =
    kind === "video" ? MAX_VIDEO_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;

  if (!allowedTypes.includes(file.mimetype || file.type)) {
    return {
      valid: false,
      message: `Invalid ${kind} file type. Allowed: ${allowedTypes.join(", ")}`,
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      message: `File too large. Max size is ${Math.round(maxSize / (1024 * 1024))} MB.`,
    };
  }

  return { valid: true };
}

