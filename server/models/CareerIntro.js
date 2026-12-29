import mongoose from "mongoose";

const CareerIntroSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "career-intro",
      unique: true,
      immutable: true,
    },
    infoTag: { type: String, default: "", trim: true },
    heading: { type: String, default: "", trim: true },
    content: { type: String, default: "" }, // Tiptap HTML
    image: { type: String, default: "", trim: true },
    growTag: { type: String, default: "", trim: true },
    growHeading: { type: String, default: "", trim: true },
    growDescription: { type: String, default: "", trim: true },
    jobsTag: { type: String, default: "", trim: true },
    jobsHeading: { type: String, default: "", trim: true },
    applyEmail: {
      type: String,
      default: "careers@precimacengineering.com",
      trim: true,
    },
  },
  { timestamps: true }
);

if (
  mongoose.models.CareerIntro &&
  !mongoose.models.CareerIntro.schema.path("applyEmail")
) {
  delete mongoose.models.CareerIntro;
}

export const CareerIntro =
  mongoose.models.CareerIntro ||
  mongoose.model("CareerIntro", CareerIntroSchema);

