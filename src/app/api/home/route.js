import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { HomeContent } from "../../../../server/models/HomeContent";

export async function GET() {
  try {
    await connectDB();
    let doc = await HomeContent.findOne({ key: "home" });
    if (!doc) {
      doc = await HomeContent.create({ key: "home" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/home] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load content right now. Please try again later." },
      { status: 500 }
    );
  }
}

