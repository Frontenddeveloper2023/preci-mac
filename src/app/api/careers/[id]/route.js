import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Career } from "../../../../../server/models/Career";
import { notifyContentUpdated } from "@/lib/liveUpdates";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const job = await Career.findById(id).lean();
    if (!job) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: job });
  } catch (error) {
    console.error("[GET /api/careers/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load job opening right now." },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const updates = {};
    if (typeof body?.title === "string") updates.title = body.title.trim();
    if (typeof body?.department === "string") updates.department = body.department.trim();
    if (typeof body?.type === "string") updates.type = body.type.trim();
    if (typeof body?.experience === "string") updates.experience = body.experience.trim();
    if (typeof body?.description === "string") updates.description = body.description.trim();
    if (typeof body?.emailSubject === "string") updates.emailSubject = body.emailSubject.trim();
    if (Array.isArray(body?.responsibilities)) {
      updates.responsibilities = body.responsibilities.map((s) => s.trim()).filter(Boolean);
    }
    if (Array.isArray(body?.qualifications)) {
      updates.qualifications = body.qualifications.map((s) => s.trim()).filter(Boolean);
    }
    if (Array.isArray(body?.skills)) {
      updates.skills = body.skills.map((s) => s.trim()).filter(Boolean);
    }
    if (typeof body?.isActive === "boolean") updates.isActive = body.isActive;

    await connectDB();
    const updated = await Career.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    revalidatePath("/career");
    notifyContentUpdated("career");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/careers/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const deleted = await Career.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Job opening not found." },
        { status: 404 }
      );
    }

    revalidatePath("/career");
    notifyContentUpdated("career");

    return NextResponse.json({
      success: true,
      message: "Job opening removed successfully.",
    });
  } catch (error) {
    console.error("[DELETE /api/careers/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to remove job opening right now." },
      { status: 500 }
    );
  }
}

