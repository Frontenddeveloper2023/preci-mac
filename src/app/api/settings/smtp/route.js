import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { SmtpSettings } from "../../../../../server/models/SmtpSettings";

function sanitizeSmtp(doc) {
  const plain = doc?.toObject ? doc.toObject() : doc || {};
  return {
    ...plain,
    password: "",
    hasPassword: Boolean(plain.password),
  };
}

export async function GET(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    await connectDB();
    let doc = await SmtpSettings.findOne({ key: "smtp" }).lean();
    if (!doc) {
      doc = await SmtpSettings.create({ key: "smtp" });
    }
    return NextResponse.json({ success: true, data: sanitizeSmtp(doc) });
  } catch (error) {
    console.error("[GET /api/settings/smtp] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load mail settings right now." },
      { status: 500 }
    );
  }
}

export async function PUT(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid data provided. Please try again." },
        { status: 400 }
      );
    }

    const fromEmail = body.fromEmail?.trim() ?? "";
    const updates = {
      host: body.host?.trim() ?? "",
      port: Number(body.port) || 587,
      encryption: ["tls", "ssl", "none"].includes(body.encryption)
        ? body.encryption
        : "tls",
      username: fromEmail,
      fromName: body.fromName?.trim() ?? "",
      fromEmail,
      receiverEmail: body.receiverEmail?.trim() ?? "",
    };

    if (typeof body.password === "string" && body.password.trim() !== "") {
      updates.password = body.password;
    }

    await connectDB();
    const updated = await SmtpSettings.findOneAndUpdate(
      { key: "smtp" },
      { $set: updates },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({
      success: true,
      message: "Mail settings saved successfully.",
      data: sanitizeSmtp(updated),
    });
  } catch (error) {
    console.error("[PUT /api/settings/smtp] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save mail settings right now." },
      { status: 500 }
    );
  }
}

