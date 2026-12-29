import mongoose from "mongoose";

const ActivityPhotoSchema = new mongoose.Schema(
  {
    src: { type: String, required: true, trim: true },
    caption: { type: String, default: "", trim: true },
  },
  { _id: true }
);

const ActivityVideoSchema = new mongoose.Schema(
  {
    title: { type: String, default: "", trim: true },
    duration: { type: String, default: "", trim: true },
    src: { type: String, required: true, trim: true },
  },
  { _id: true }
);

const ActivitySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
      lowercase: true,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    coverImage: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    photos: {
      type: [ActivityPhotoSchema],
      default: [],
    },
    videos: {
      type: [ActivityVideoSchema],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Always fast for sorting recent posts first
ActivitySchema.index({ date: -1, createdAt: -1 });

if (
  mongoose.models.Activity &&
  mongoose.models.Activity.schema.path("videos")?.schema?.path("title")?.isRequired
) {
  delete mongoose.models.Activity;
}

export const Activity =
  mongoose.models.Activity || mongoose.model("Activity", ActivitySchema);

