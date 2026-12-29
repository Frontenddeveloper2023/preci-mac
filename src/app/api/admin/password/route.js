import crypto from "crypto";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { AdminAccount } from "../../../../../server/models/AdminAccount";

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function PUT(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const currentPassword = String(body?.currentPassword || "");
    const newPassword = String(body?.newPassword || "");

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, message: "Current password and new password are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters." },
        { status: 400 }
      );
    }

    await connectDB();
    const dbAdmin = await AdminAccount.findOne({ key: "primary-admin" }).lean();
    const fallbackUsername = process.env.ADMIN_USERNAME || "admin";
    const fallbackPassword = process.env.ADMIN_PASSWORD || "";

    let isCurrentValid = false;
    if (dbAdmin && dbAdmin.passwordHash) {
      isCurrentValid = await bcrypt.compare(currentPassword, dbAdmin.passwordHash);
    } else if (fallbackPassword) {
      isCurrentValid = safeEqual(currentPassword, fallbackPassword);
    }

    if (!isCurrentValid) {
      return NextResponse.json(
        { success: false, message: "Current password is incorrect." },
        { status: 400 }
      );
    }

    const passwordHash = await bcrypt.hash(newPassword, 12);
    await AdminAccount.findOneAndUpdate(
      { key: "primary-admin" },
      {
        $set: {
          username: dbAdmin?.username || auth.user?.username || fallbackUsername,
          passwordHash,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Admin password updated successfully.",
    });
  } catch (error) {
    console.error("[PUT /api/admin/password] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to update password right now." },
      { status: 500 }
    );
  }
}

