import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { ContactInfo } from "../../../../../server/models/ContactInfo";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await ContactInfo.findOne({ key: "contact-info" });
    if (!doc) {
      doc = await ContactInfo.create({ key: "contact-info" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/contact/details] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load contact details right now." },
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
    const stringFields = [
      "infoTag",
      "heading",
      "sideHeading",
      "sideDescription",
      "address",
      "phone",
      "whatsapp",
      "gstNo",
    ];
    for (const field of stringFields) {
      if (field in body) {
        updates[field] = body[field] ?? "";
      }
    }
    if ("mobiles" in body) {
      updates.mobiles = Array.isArray(body.mobiles)
        ? body.mobiles.map((s) => String(s).trim()).filter(Boolean)
        : [];
    }
    if ("emails" in body) {
      updates.emails = Array.isArray(body.emails)
        ? body.emails.map((s) => String(s).trim()).filter(Boolean)
        : [];
    }

    await connectDB();
    const updated = await ContactInfo.findOneAndUpdate(
      { key: "contact-info" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/contact");
    notifyContentUpdated("contact");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/contact/details] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

