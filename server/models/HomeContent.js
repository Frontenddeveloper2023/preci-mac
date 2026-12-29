import mongoose from "mongoose";

const CapabilityItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
  },
  { _id: true }
);

const PillarItemSchema = new mongoose.Schema(
  {
    number: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: true }
);

const CustomerLogoSchema = new mongoose.Schema(
  {
    name: { type: String, default: "", trim: true },
    src: { type: String, required: true, trim: true },
  },
  { _id: true }
);

const HomeContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "home",
      unique: true,
      immutable: true,
    },
    hero: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      header1: { type: String, default: "", trim: true },
      header2: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      videoUrl: { type: String, default: "", trim: true },
    },
    about: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      header1: { type: String, default: "", trim: true },
      header2: { type: String, default: "", trim: true },
      content: { type: String, default: "" }, // Tiptap HTML
      card1Title: { type: String, default: "", trim: true },
      card1Description: { type: String, default: "", trim: true },
      card2Title: { type: String, default: "", trim: true },
      card2Description: { type: String, default: "", trim: true },
    },
    capabilities: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      items: { type: [CapabilityItemSchema], default: [] },
    },
    productsSection: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      showCount: { type: Number, default: 8, min: 1, max: 50 },
      selectedProductIds: { type: [String], default: [] },
    },
    strategicFocus: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      image: { type: String, default: "", trim: true },
      pillars: { type: [PillarItemSchema], default: [] },
    },
    activitiesSection: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      showCount: { type: Number, default: 4, min: 1, max: 20 },
    },
    customers: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      rowOne: { type: [CustomerLogoSchema], default: [] },
      rowTwo: { type: [CustomerLogoSchema], default: [] },
    },
  },
  { timestamps: true }
);

if (
  mongoose.models.HomeContent &&
  !mongoose.models.HomeContent.schema.path("productsSection.selectedProductIds")
) {
  delete mongoose.models.HomeContent;
}

export const HomeContent =
  mongoose.models.HomeContent ||
  mongoose.model("HomeContent", HomeContentSchema);

