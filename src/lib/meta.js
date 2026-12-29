import { connectDB } from "@/lib/db";
import { MetaDetails } from "../../server/models/MetaDetails";

export async function getPageMetadata(pageKey, fallback = {}) {
  try {
    await connectDB();
    const doc = await MetaDetails.findOne({ key: "meta-details" }).lean();
    const meta = doc?.[pageKey];

    const title = meta?.title?.trim() || fallback.title;
    const description = meta?.description?.trim() || fallback.description;
    const keywordsRaw = meta?.keywords?.trim();
    const keywords = keywordsRaw
      ? keywordsRaw
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean)
      : fallback.keywords;

    return {
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(keywords ? { keywords } : {}),
    };
  } catch (error) {
    console.error(`[getPageMetadata:${pageKey}] Error:`, error);
    return fallback;
  }
}

