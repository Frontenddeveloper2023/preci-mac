import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { AboutContent } from "../../../../server/models/AboutContent";

export async function GET() {
  try {
    await connectDB();
    let doc = await AboutContent.findOne({ key: "about" });
    if (!doc) {
      doc = await AboutContent.create({ key: "about" });
    }
    return NextResponse.json({ success: true, data: doc });
  } catch (error) {
    console.error("[GET /api/about] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load content right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

