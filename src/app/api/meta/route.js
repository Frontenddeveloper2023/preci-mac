import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { MetaDetails } from "../../../../server/models/MetaDetails";
import { notifyContentUpdated } from "@/lib/liveUpdates";

const ALLOWED_PAGES = [
  "home",
  "about",
  "ourTeam",
  "products",
  "activities",
  "career",
  "contact",
];

export async function GET() {
  try {
    await connectDB();
    let doc = await MetaDetails.findOne({ key: "meta-details" }).lean();
    if (!doc) {
      doc = await MetaDetails.create({ key: "meta-details" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/meta] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load meta details right now." },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid data provided. Please try again." },
        { status: 400 }
      );
    }

    const updates = {};
    for (const pageKey of ALLOWED_PAGES) {
      if (body[pageKey] && typeof body[pageKey] === "object") {
        updates[`${pageKey}.title`] = String(body[pageKey].title || "").trim();
        updates[`${pageKey}.description`] = String(body[pageKey].description || "").trim();
        updates[`${pageKey}.keywords`] = String(body[pageKey].keywords || "").trim();
      }
    }

    await connectDB();
    const updated = await MetaDetails.findOneAndUpdate(
      { key: "meta-details" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    ["/", "/about", "/our-team", "/our-product", "/activities", "/career", "/contact"].forEach(
      (route) => revalidatePath(route)
    );
    notifyContentUpdated("meta");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/meta] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save meta details right now." },
      { status: 500 }
    );
  }
}

