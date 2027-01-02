import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Product } from "../../../../../server/models/Product";
import { HomeContent } from "../../../../../server/models/HomeContent";
import { deleteUploadedFile } from "@/lib/serverUploads";
import { notifyContentUpdated } from "@/lib/liveUpdates";

function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const product = await Product.findById(id).lean();
    if (!product) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: product });
  } catch (error) {
    console.error("[GET /api/products/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to load product right now." },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await params;
    if (!isValidId(id)) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    const body = await request.json();
    const updates = {};
    if (typeof body?.name === "string") updates.name = body.name.trim();
    if (typeof body?.category === "string") updates.category = body.category.trim();
    if (typeof body?.image === "string") updates.image = body.image;
    if (typeof body?.description === "string") updates.description = body.description.trim();
    if (body?.sortOrder !== undefined && Number.isFinite(Number(body.sortOrder))) {
      updates.sortOrder = Number(body.sortOrder);
    }
    if (typeof body?.isActive === "boolean") updates.isActive = body.isActive;

    await connectDB();
    const existing = await Product.findById(id).lean();
    const updated = await Product.findByIdAndUpdate(
      id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    if (existing?.image && existing.image !== updated.image) {
      await deleteUploadedFile(existing.image);
    }

    revalidatePath("/");
    revalidatePath("/our-product");
    notifyContentUpdated("products");

    return NextResponse.json({
      success: true,
      message: "Changes saved successfully.",
      data: updated,
    });
  } catch (error) {
    console.error("[PUT /api/products/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save changes right now." },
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
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    await connectDB();
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json(
        { success: false, message: "Product not found." },
        { status: 404 }
      );
    }

    await HomeContent.updateOne(
      { key: "home" },
      { $pull: { "productsSection.selectedProductIds": String(id) } }
    );

    if (deleted.image) {
      await deleteUploadedFile(deleted.image);
    }

    revalidatePath("/");
    revalidatePath("/our-product");
    notifyContentUpdated("products");

    return NextResponse.json({
      success: true,
      message: "Product removed successfully.",
    });
  } catch (error) {
    console.error("[DELETE /api/products/[id]] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to remove product right now." },
      { status: 500 }
    );
  }
}

