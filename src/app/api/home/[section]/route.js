import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { HomeContent } from "../../../../../server/models/HomeContent";
import { cleanupRemovedUploadFiles } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

const ALLOWED_SECTIONS = [
  "hero",
  "about",
  "capabilities",
  "productsSection",
  "strategicFocus",
  "activitiesSection",
  "customers",
];

function isValidSection(section) {
  return ALLOWED_SECTIONS.includes(section);
}

export async function GET(_request, { params }) {
  try {
    const { section } = await params;
    if (!isValidSection(section)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid section "${section}". Allowed: ${ALLOWED_SECTIONS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    await connectDB();

    let doc = await HomeContent.findOne({ key: "home" });
    if (!doc) {
      doc = await HomeContent.create({ key: "home" });
    }

    return NextResponse.json({
      success: true,
      section,
      data: doc[section] ?? {},
    });
  } catch (error) {
    console.error("[GET /api/home/[section]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load content right now. Please try again later." },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const { section } = await params;
    if (!isValidSection(section)) {
      return NextResponse.json(
        {
          success: false,
          message: `Invalid section "${section}". Allowed: ${ALLOWED_SECTIONS.join(", ")}`,
        },
        { status: 400 }
      );
    }

    const payload = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json(
        { success: false, message: "Request body must be a valid JSON object." },
        { status: 400 }
      );
    }

    await connectDB();

    const existingDoc = await HomeContent.findOne({ key: "home" }).lean();
    const previousSection = existingDoc?.[section] ?? null;

    const updates = {};
    for (const [field, value] of Object.entries(payload)) {
      updates[`${section}.${field}`] = value;
    }

    const updated = await HomeContent.findOneAndUpdate(
      { key: "home" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    if (previousSection) {
      await cleanupRemovedUploadFiles(previousSection, updated[section]);
    }

    revalidatePath("/");
    notifyContentUpdated(`home:${section}`);

    return NextResponse.json({
      success: true,
      message: `${section} updated successfully.`,
      section,
      data: updated[section],
    });
  } catch (error) {
    console.error("[PUT /api/home/[section]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now. Please try again later." },
      { status: 500 }
    );
  }
}

