import mongoose from "mongoose";

const ProductIntroSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "product-intro",
      unique: true,
      immutable: true,
    },
    infoTag: { type: String, default: "", trim: true },
    heading: { type: String, default: "", trim: true },
    content: { type: String, default: "" }, // Tiptap HTML
    tagline: { type: String, default: "", trim: true },
    galleryTag: { type: String, default: "", trim: true },
    galleryHeading: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

if (
  mongoose.models.ProductIntro &&
  !mongoose.models.ProductIntro.schema.path("galleryHeading")
) {
  delete mongoose.models.ProductIntro;
}

export const ProductIntro =
  mongoose.models.ProductIntro ||
  mongoose.model("ProductIntro", ProductIntroSchema);

