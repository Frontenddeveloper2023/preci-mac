import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { TeamMember } from "../../../../server/models/TeamMember";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    const members = await TeamMember.find()
      .sort({ sortOrder: 1, createdAt: 1 })
      .lean();
    return NextResponse.json({ success: true, data: members });
  } catch (error) {
    console.error("[GET /api/team] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load team members right now. Please try again later.",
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
    const name = body?.name?.trim();
    const designation = body?.designation?.trim();

    if (!name || !designation) {
      return NextResponse.json(
        { success: false, message: "Name and designation are required." },
        { status: 400 }
      );
    }

    await connectDB();

    const member = await TeamMember.create({
      name,
      designation,
      image: body?.image || "",
      sortOrder: Number.isFinite(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0,
      isActive: body?.isActive !== false,
    });

    revalidatePath("/our-team");
    notifyContentUpdated("team");

    return NextResponse.json(
      {
        success: true,
        message: "Team member added successfully.",
        data: member,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/team] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to add team member right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

