import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectDB } from "@/lib/db";
import { SmtpSettings } from "../../../../../server/models/SmtpSettings";

export const runtime = "nodejs";

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request) {
  try {
    const body = await request.json();
    const firstName = String(body?.firstName || "").trim();
    const lastName = String(body?.lastName || "").trim();
    const email = String(body?.email || "").trim();
    const service = String(body?.service || "").trim();
    const message = String(body?.message || "").trim();

    if (!firstName || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const smtp = await SmtpSettings.findOne({ key: "smtp" }).lean();

    const host = smtp?.host?.trim();
    const port = Number(smtp?.port) || 587;
    const encryption = smtp?.encryption || "tls";
    const fromEmail = smtp?.fromEmail?.trim() || smtp?.username?.trim();
    const username = fromEmail;
    const password = smtp?.password || "";
    const fromName = smtp?.fromName?.trim() || "PRECI-MAC Website";
    const receiverEmail = smtp?.receiverEmail?.trim() || fromEmail;

    if (!host || !username || !password || !receiverEmail) {
      return NextResponse.json(
        {
          success: false,
          message: "Mail service is not configured yet. Please contact us directly by phone or email.",
        },
        { status: 503 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: encryption === "ssl" || port === 465,
      auth: {
        user: username,
        pass: password,
      },
      ...(encryption === "none" ? { ignoreTLS: true } : {}),
    });

    const fullName = `${firstName} ${lastName}`.trim();
    const subject = service
      ? `New Website Enquiry: ${service} (${fullName})`
      : `New Website Enquiry from ${fullName}`;

    const text = [
      `New enquiry received from the PRECI-MAC website:`,
      ``,
      `Name: ${fullName}`,
      `Email: ${email}`,
      ...(service ? [`Service: ${service}`] : []),
      ``,
      `Message:`,
      message,
    ].join("\n");

    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #1e242b;">
        <div style="background: #15181D; color: #ffffff; padding: 18px 24px; border-radius: 12px 12px 0 0;">
          <h2 style="margin: 0; font-size: 18px;">New Website Enquiry</h2>
          <p style="margin: 4px 0 0; font-size: 12px; color: #F28C28;">PRECI-MAC Engineering Enterprises</p>
        </div>
        <div style="border: 1px solid #e5e7eb; border-top: none; padding: 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #6b7280; width: 120px;"><strong>Name</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(fullName)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #6b7280;"><strong>Email</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${escapeHtml(email)}" style="color: #E87817;">${escapeHtml(email)}</a></td>
            </tr>
            ${
              service
                ? `<tr>
                    <td style="padding: 8px 0; color: #6b7280;"><strong>Service</strong></td>
                    <td style="padding: 8px 0;">${escapeHtml(service)}</td>
                  </tr>`
                : ""
            }
          </table>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
          <p style="margin: 0 0 8px; font-size: 13px; color: #6b7280;"><strong>Message</strong></p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6; white-space: pre-line;">${escapeHtml(message)}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: receiverEmail,
      replyTo: email,
      subject,
      text,
      html,
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for reaching out. We will get back to you shortly.",
    });
  } catch (error) {
    console.error("[POST /api/contact/enquiries] Error:", error);
    let message = "Unable to send your message right now. Please try again later.";
    if (error?.code === "EAUTH" || error?.responseCode === 535) {
      message = "Mail server login failed. Please check SMTP username and App Password.";
    } else if (error?.code === "ECONNECTION" || error?.code === "ETIMEDOUT" || error?.code === "ESOCKET") {
      message = "Could not connect to the mail server. Please check SMTP host, port, and encryption.";
    } else if (error?.code === "ENOTFOUND") {
      message = "Mail server host could not be found. Please check SMTP host.";
    }
    return NextResponse.json(
      {
        success: false,
        message,
      },
      { status: 500 }
    );
  }
}
