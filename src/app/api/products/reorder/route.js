import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { verifyAdminRequest } from "@/lib/auth";
import { Product } from "../../../../../server/models/Product";
import { notifyContentUpdated } from "@/lib/liveUpdates";

export async function PUT(request) {
  const auth = verifyAdminRequest(request);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json();
    const orderedIds = Array.isArray(body?.orderedIds) ? body.orderedIds : [];

    if (orderedIds.length === 0) {
      return NextResponse.json(
        { success: false, message: "No items provided to reorder." },
        { status: 400 }
      );
    }

    const validIds = orderedIds.filter((id) => mongoose.Types.ObjectId.isValid(id));
    if (validIds.length === 0) {
      return NextResponse.json(
        { success: false, message: "Invalid item order." },
        { status: 400 }
      );
    }

    await connectDB();
    await Product.bulkWrite(
      validIds.map((id, index) => ({
        updateOne: {
          filter: { _id: id },
          update: { $set: { sortOrder: index } },
        },
      }))
    );

    revalidatePath("/");
    revalidatePath("/our-product");
    notifyContentUpdated("products");

    return NextResponse.json({
      success: true,
      message: "Order updated successfully.",
    });
  } catch (error) {
    console.error("[PUT /api/products/reorder] Error:", error);
    return NextResponse.json(
      { success: false, message: "Unable to save new order right now." },
      { status: 500 }
    );
  }
}

