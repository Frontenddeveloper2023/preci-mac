import mongoose from "mongoose";

const ActivityIntroSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "activity-intro",
      unique: true,
      immutable: true,
    },
    listTag: { type: String, default: "", trim: true },
    listHeading: { type: String, default: "", trim: true },
    introTag: { type: String, default: "", trim: true },
    introHeading: { type: String, default: "", trim: true },
    introImage: { type: String, default: "", trim: true },
    card1: { type: String, default: "", trim: true },
    card2: { type: String, default: "", trim: true },
    card3: { type: String, default: "", trim: true },
    card4: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

if (
  mongoose.models.ActivityIntro &&
  !mongoose.models.ActivityIntro.schema.path("introImage")
) {
  delete mongoose.models.ActivityIntro;
}

export const ActivityIntro =
  mongoose.models.ActivityIntro ||
  mongoose.model("ActivityIntro", ActivityIntroSchema);

