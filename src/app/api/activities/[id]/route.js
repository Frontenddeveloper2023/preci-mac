import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Activity } from "../../../../../server/models/Activity";
import { cleanupRemovedUploadFiles } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const activity = await Activity.findById(id).lean();
    if (!activity) {
      return NextResponse.json(
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: activity });
  } catch (error) {
    console.error("[GET /api/activities/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load activity right now." },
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
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const updates = {};
    if (typeof body?.title === "string") updates.title = body.title.trim();
    if (typeof body?.coverImage === "string") updates.coverImage = body.coverImage;
    if (typeof body?.description === "string") updates.description = body.description;
    if (body?.date) {
      const parsedDate = new Date(body.date);
      if (!Number.isNaN(parsedDate.getTime())) updates.date = parsedDate;
    }
    if (Array.isArray(body?.photos)) {
      updates.photos = body.photos.filter((p) => p?.src);
    }
    if (Array.isArray(body?.videos)) {
      updates.videos = body.videos
        .filter((v) => v?.src?.trim())
        .map((v) => ({
          title: v.title?.trim() || "",
          duration: v.duration?.trim() || "",
          src: v.src.trim(),
        }));
    }
    if (typeof body?.isActive === "boolean") updates.isActive = body.isActive;

    await connectDB();
    const existing = await Activity.findById(id).lean();
    const updated = await Activity.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    if (existing) {
      await cleanupRemovedUploadFiles(existing, updated.toObject());
    }

    revalidatePath("/");
    revalidatePath("/activities");
    notifyContentUpdated("activities");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/activities/[id]] Error:", error);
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
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const deleted = await Activity.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Activity not found." },
        { status: 404 }
      );
    }

    await cleanupRemovedUploadFiles(deleted.toObject(), null);

    revalidatePath("/");
    revalidatePath("/activities");
    notifyContentUpdated("activities");

    return NextResponse.json({
      success: true,
      message: "Activity removed successfully.",
    });
  } catch (error) {
    console.error("[DELETE /api/activities/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to remove activity right now." },
      { status: 500 }
    );
  }
}

