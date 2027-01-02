import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { FooterContent } from "../../../../server/models/FooterContent";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await FooterContent.findOne({ key: "footer" }).lean();
    if (!doc) {
      doc = await FooterContent.create({ key: "footer" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/footer] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load footer content right now." },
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
    if ("description" in body) updates.description = String(body.description || "");
    if ("capabilitiesTitle" in body) {
      updates.capabilitiesTitle = String(body.capabilitiesTitle || "").trim();
    }
    if ("capabilities" in body) {
      updates.capabilities = Array.isArray(body.capabilities)
        ? body.capabilities.map((item) => String(item).trim()).filter(Boolean)
        : [];
    }
    if ("address" in body) updates.address = String(body.address || "");
    if ("phone" in body) updates.phone = String(body.phone || "").trim();
    if ("emails" in body) {
      updates.emails = Array.isArray(body.emails)
        ? body.emails.map((item) => String(item).trim()).filter(Boolean)
        : [];
    }

    await connectDB();
    const updated = await FooterContent.findOneAndUpdate(
      { key: "footer" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/", "layout");
    notifyContentUpdated("footer");

    return NextResponse.json({
      success: true,
      message: "Footer changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/footer] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save footer changes right now." },
      { status: 500 }
    );
  }
}

