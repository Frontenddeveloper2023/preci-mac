import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { ProductIntro } from "../../../../../server/models/ProductIntro";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await ProductIntro.findOne({ key: "product-intro" });
    if (!doc) {
      doc = await ProductIntro.create({ key: "product-intro" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/products/intro] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load content right now." },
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
    const allowedFields = [
      "infoTag",
      "heading",
      "content",
      "tagline",
      "galleryTag",
      "galleryHeading",
    ];
    for (const field of allowedFields) {
      if (field in body) {
        updates[field] = body[field] ?? "";
      }
    }

    await connectDB();
    const updated = await ProductIntro.findOneAndUpdate(
      { key: "product-intro" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/our-product");
    notifyContentUpdated("products");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/products/intro] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

