import { BASE_PATH } from "@/lib/basePath";

export const dynamic = "force-static";

export default function sitemap() {
  const origin = (process.env.NEXT_PUBLIC_SITE_URL || "https://example.com").replace(/\/+$/, "");
  const baseUrl = `${origin}${BASE_PATH}`;

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1.0,
    },
  ];
}
