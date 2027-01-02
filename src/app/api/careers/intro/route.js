import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { CareerIntro } from "../../../../../server/models/CareerIntro";
import { deleteUploadedFile } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    let doc = await CareerIntro.findOne({ key: "career-intro" });
    if (!doc) {
      doc = await CareerIntro.create({ key: "career-intro" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/careers/intro] Error:", error);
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
      "image",
      "growTag",
      "growHeading",
      "growDescription",
      "jobsTag",
      "jobsHeading",
      "applyEmail",
    ];
    for (const field of allowedFields) {
      if (field in body) {
        updates[field] = body[field] ?? "";
      }
    }

    await connectDB();
    const existing = await CareerIntro.findOne({ key: "career-intro" }).lean();
    const updated = await CareerIntro.findOneAndUpdate(
      { key: "career-intro" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    if (existing?.image && existing.image !== updated.image) {
      await deleteUploadedFile(existing.image);
    }

    revalidatePath("/career");
    notifyContentUpdated("career");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/careers/intro] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

