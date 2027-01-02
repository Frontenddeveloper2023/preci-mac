import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { TeamIntro } from "../../../../../server/models/TeamIntro";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await TeamIntro.findOne({ key: "team-intro" });
    if (!doc) {
      doc = await TeamIntro.create({ key: "team-intro" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/team/intro] Error:", error);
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
      "card1",
      "card2",
      "card3",
      "marqueeRow1",
      "marqueeRow2",
      "bottomInfoTag",
      "bottomHeading",
      "bottomDescription",
    ];
    for (const field of allowedFields) {
      if (field in body) {
        if (field === "marqueeRow1" || field === "marqueeRow2") {
          updates[field] = Array.isArray(body[field]) ? body[field] : [];
        } else if (field === "card1" || field === "card2" || field === "card3") {
          updates[field] = body[field] ?? {};
        } else {
          updates[field] = body[field] ?? "";
        }
      }
    }

    await connectDB();
    const updated = await TeamIntro.findOneAndUpdate(
      { key: "team-intro" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    revalidatePath("/our-team");
    notifyContentUpdated("team");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/team/intro] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

