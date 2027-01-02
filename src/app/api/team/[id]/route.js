import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { TeamMember } from "../../../../../server/models/TeamMember";
import { deleteUploadedFile } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const member = await TeamMember.findById(id).lean();
    if (!member) {
      return NextResponse.json(
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: member });
  } catch (error) {
    console.error("[GET /api/team/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load team member right now." },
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
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const updates = {};
    if (typeof body?.name === "string") updates.name = body.name.trim();
    if (typeof body?.designation === "string") updates.designation = body.designation.trim();
    if (typeof body?.image === "string") updates.image = body.image;
    if (body?.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
      updates.sortOrder = Number(body.sortOrder);
    }
    if (typeof body?.isActive === "boolean") updates.isActive = body.isActive;

    await connectDB();
    const existing = await TeamMember.findById(id).lean();
    const updated = await TeamMember.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    if (existing?.image && existing.image !== updated.image) {
      await deleteUploadedFile(existing.image);
    }

    revalidatePath("/our-team");
    notifyContentUpdated("team");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/team/[id]] Error:", error);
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
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const deleted = await TeamMember.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Team member not found." },
        { status: 404 }
      );
    }

    if (deleted.image) {
      await deleteUploadedFile(deleted.image);
    }

    revalidatePath("/our-team");
    notifyContentUpdated("team");

    return NextResponse.json({
      success: true,
      message: "Team member removed successfully.",
    });
  } catch (error) {
    console.error("[DELETE /api/team/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to remove team member right now." },
      { status: 500 }
    );
  }
}

