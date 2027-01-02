import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { AboutContent } from "../../../../../server/models/AboutContent";
import { cleanupRemovedUploadFiles } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

const ALLOWED_SECTIONS = ["overview", "principles", "quality", "facilities"];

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
          message: "Requested section could not be found.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    let doc = await AboutContent.findOne({ key: "about" });
    if (!doc) {
      doc = await AboutContent.create({ key: "about" });
    }

    return NextResponse.json({
      success: true,
      section,
      data: doc[section] ?? {},
    });
  } catch (error) {
    console.error("[GET /api/about/[section]] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load content right now. Please try again later.",
      },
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
          message: "Requested section could not be found.",
        },
        { status: 400 }
      );
    }

    const payload = await request.json();
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid data provided. Please try again.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    const existingDoc = await AboutContent.findOne({ key: "about" }).lean();
    const previousSection = existingDoc?.[section] ?? null;

    const updates = {};
    for (const [field, value] of Object.entries(payload)) {
      updates[`${section}.${field}`] = value;
    }

    const updated = await AboutContent.findOneAndUpdate(
      { key: "about" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    if (previousSection) {
      await cleanupRemovedUploadFiles(previousSection, updated[section]);
    }

    revalidatePath("/about");
    notifyContentUpdated(`about:${section}`);

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      section,
      data: updated[section],
    });
  } catch (error) {
    console.error("[PUT /api/about/[section]] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to save changes right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

