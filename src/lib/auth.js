import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export function verifyAdminRequest(request) {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    console.error("[auth] Missing JWT_SECRET in .env");
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: "Authentication service is temporarily unavailable." },
        { status: 500 }
      ),
    };
  }

  let token = request.cookies?.get("admin_token")?.value || "";

  if (!token) {
    const authHeader = request.headers.get("authorization") || "";
    if (authHeader.startsWith("Bearer ")) {
      token = authHeader.slice(7).trim();
    }
  }

  if (!token) {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: "Please sign in to perform this action." },
        { status: 401 }
      ),
    };
  }

  try {
    const payload = jwt.verify(token, jwtSecret);
    if (payload?.role !== "admin") {
      return {
        ok: false,
        response: NextResponse.json(
          { success: false, message: "Unauthorized access." },
          { status: 403 }
        ),
      };
    }
    return { ok: true, user: payload };
  } catch {
    return {
      ok: false,
      response: NextResponse.json(
        { success: false, message: "Session expired. Please sign in again." },
        { status: 401 }
      ),
    };
  }
}

