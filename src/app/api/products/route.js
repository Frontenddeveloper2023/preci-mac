import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Product } from "../../../../server/models/Product";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function GET() {
  try {
    await connectDB();
    const products = await Product.find()
      .sort({ sortOrder: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ success: true, data: products });
  } catch (error) {
    console.error("[GET /api/products] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to load products right now. Please try again later.",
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
    const image = body?.image?.trim();

    if (!name || !image) {
      return NextResponse.json(
        { success: false, message: "Product name and image are required." },
        { status: 400 }
      );
    }

    await connectDB();
    const product = await Product.create({
      name,
      category: body?.category?.trim() || "Machined Components",
      image,
      description: body?.description?.trim() || "",
      sortOrder: Number.isFinite(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0,
      isActive: body?.isActive !== false,
    });

    revalidatePath("/");
    revalidatePath("/our-product");
    notifyContentUpdated("products");

    return NextResponse.json(
      {
        success: true,
        message: "Product added successfully.",
        data: product,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/products] Error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Unable to add product right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}

