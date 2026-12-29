import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Enquiry } from "../../../../../../server/models/Enquiry";

const ALLOWED_STATUSES = ["new", "read", "replied", "closed"];

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function PUT(request, { params }) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Enquiry not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const status = body?.status;
    if (!ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json(
        { success: false, message: "Invalid status value." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await Enquiry.findByIdAndUpdate(
      id,
      { $set: { status } },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Status updated successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/contact/enquiries/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to update status right now." },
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
        { success: false, message: "Enquiry not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const deleted = await Enquiry.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Enquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry removed successfully.",
    });
  } catch (error) {
    console.error("[DELETE /api/contact/enquiries/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to remove enquiry right now." },
      { status: 500 }
    );
  }
}

