import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Career } from "../../../../server/models/Career";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    const jobs = await Career.find().sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, data: jobs });
  } catch (error) {
    console.error("[GET /api/careers] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load job openings right now. Please try again later.",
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

    if (!title) {
      return NextResponse.json(
        { success: false, message: "Job title is required." },
        { status: 400 }
      );
    }

    await connectDB();
    const job = await Career.create({
      title,
      department: body?.department?.trim() || "Manufacturing",
      type: body?.type?.trim() || "Full-time",
      experience: body?.experience?.trim() || "",
      description: body?.description?.trim() || "",
      responsibilities: Array.isArray(body?.responsibilities)
        ? body.responsibilities.map((s) => s.trim()).filter(Boolean)
        : [],
      qualifications: Array.isArray(body?.qualifications)
        ? body.qualifications.map((s) => s.trim()).filter(Boolean)
        : [],
      skills: Array.isArray(body?.skills)
        ? body.skills.map((s) => s.trim()).filter(Boolean)
        : [],
      emailSubject: body?.emailSubject?.trim() || `Application for ${title} Position`,
      isActive: body?.isActive !== false,
    });

    revalidatePath("/career");
    notifyContentUpdated("career");

    return NextResponse.json(
      {
        success: true,
        message: "Job opening added successfully.",
        data: job,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/careers] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to add job opening right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

