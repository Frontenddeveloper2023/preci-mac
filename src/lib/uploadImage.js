import { withBasePath } from "@/lib/basePath";

export async function uploadImageFile(file) {
  if (!file) {
    throw new Error("No file selected.");
  }

  const formData = new FormData();
  formData.append("file", file);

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

