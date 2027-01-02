import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Activity } from "../../../../server/models/Activity";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    const activities = await Activity.find()
      .sort({ date: -1, createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: activities });
  } catch (error) {
    console.error("[GET /api/activities] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load activities right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const title = body?.title?.trim();
    const coverImage = body?.coverImage?.trim();

    if (!title || !coverImage) {
      return NextResponse.json(
        { success: false, message: "Title and cover image are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const parsedDate = body?.date ? new Date(body.date) : new Date();
    const safeDate = Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

    const activity = await Activity.create({
      title,
      date: safeDate,
      coverImage,
      description: body?.description || "",
      photos: Array.isArray(body?.photos)
        ? body.photos.filter((p) => p?.src)
        : [],
      videos: Array.isArray(body?.videos)
        ? body.videos
            .filter((v) => v?.src?.trim())
            .map((v) => ({
              title: v.title?.trim() || "",
              duration: v.duration?.trim() || "",
              src: v.src.trim(),
            }))
        : [],
      isActive: body?.isActive !== false,
    });

    revalidatePath("/");
    revalidatePath("/activities");
    notifyContentUpdated("activities");

    return NextResponse.json(
      {
        success: true,
        message: "Activity added successfully.",
        data: activity,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/activities] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to add activity right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

