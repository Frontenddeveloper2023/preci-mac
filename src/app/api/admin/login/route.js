import crypto from "crypto";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AdminAccount } from "../../../../../server/models/AdminAccount";

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function POST(request) {
  try {
    const adminUsername = process.env.ADMIN_USERNAME;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!adminUsername || !adminPassword || !jwtSecret) {
      console.error("[POST /api/admin/login] Missing ADMIN_USERNAME, ADMIN_PASSWORD, or JWT_SECRET in .env");
      return NextResponse.json(
        { success: false, message: "Login service is temporarily unavailable. Please try again later." },
        { status: 500 }
      );
    }

    const body = await request.json();
    const username = String(body?.username || "").trim();
    const password = String(body?.password || "");

    if (!username || !password) {
      return NextResponse.json(
        { success: false, message: "Username and password are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const dbAdmin = await AdminAccount.findOne({ key: "primary-admin" }).lean();

    let validUser = false;
    let validPass = false;
    let resolvedUsername = adminUsername;

    if (dbAdmin && dbAdmin.passwordHash) {
      resolvedUsername = dbAdmin.username || adminUsername;
      validUser = safeEqual(username, resolvedUsername);
      validPass = validUser ? await bcrypt.compare(password, dbAdmin.passwordHash) : false;
    } else {
      validUser = safeEqual(username, adminUsername);
      validPass = safeEqual(password, adminPassword);
    }

    if (!validUser || !validPass) {
      return NextResponse.json(
        { success: false, message: "Invalid username or password." },
        { status: 401 }
      );
    }

    const token = jwt.sign(
      { username: resolvedUsername, role: "admin" },
      jwtSecret,
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({
      success: true,
      user: { username: resolvedUsername, role: "admin" },
      token,
    });

    response.cookies.set("admin_token", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.error("[POST /api/admin/login] Error:", error);
    return NextResponse.json(
      { success: false, message: "Login failed. Please try again." },
      { status: 500 }
    );
  }
}
