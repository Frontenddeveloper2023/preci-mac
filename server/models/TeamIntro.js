import mongoose from "mongoose";

const HighlightCardSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const TeamIntroSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "team-intro",
      unique: true,
      immutable: true,
    },
    infoTag: { type: String, default: "", trim: true },
    heading: { type: String, default: "", trim: true },
    content: { type: String, default: "" }, // Tiptap HTML
    card1: { type: HighlightCardSchema, default: () => ({}) },
    card2: { type: HighlightCardSchema, default: () => ({}) },
    card3: { type: HighlightCardSchema, default: () => ({}) },
    marqueeRow1: { type: [String], default: [] },
    marqueeRow2: { type: [String], default: [] },
    bottomInfoTag: { type: String, default: "", trim: true },
    bottomHeading: { type: String, default: "", trim: true },
    bottomDescription: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

if (
  mongoose.models.TeamIntro &&
  !mongoose.models.TeamIntro.schema.path("bottomHeading")
) {
  delete mongoose.models.TeamIntro;
}

export const TeamIntro =
  mongoose.models.TeamIntro || mongoose.model("TeamIntro", TeamIntroSchema);

