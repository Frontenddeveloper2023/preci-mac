import mongoose from "mongoose";

const PageMetaSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    keywords: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const MetaDetailsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "meta-details",
      unique: true,
      immutable: true,
    },
    home: { type: PageMetaSchema, default: () => ({}) },
    about: { type: PageMetaSchema, default: () => ({}) },
    ourTeam: { type: PageMetaSchema, default: () => ({}) },
    products: { type: PageMetaSchema, default: () => ({}) },
    activities: { type: PageMetaSchema, default: () => ({}) },
    career: { type: PageMetaSchema, default: () => ({}) },
    contact: { type: PageMetaSchema, default: () => ({}) },
  },
  { timestamps: true }
);

export const MetaDetails =
  mongoose.models.MetaDetails ||
  mongoose.model("MetaDetails", MetaDetailsSchema);

