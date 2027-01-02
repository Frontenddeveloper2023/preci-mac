import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { ActivityIntro } from "../../../../../server/models/ActivityIntro";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await ActivityIntro.findOne({ key: "activity-intro" });
    if (!doc) {
      doc = await ActivityIntro.create({ key: "activity-intro" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/activities/intro] Error:", error);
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
      "listTag",
      "listHeading",
      "introTag",
      "introHeading",
      "introImage",
      "card1",
      "card2",
      "card3",
      "card4",
    ];
    for (const field of allowedFields) {
      if (field in body) {
        updates[field] = body[field] ?? "";
      }
    }

    await connectDB();
    const updated = await ActivityIntro.findOneAndUpdate(
      { key: "activity-intro" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/activities");
    notifyContentUpdated("activities");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/activities/intro] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

