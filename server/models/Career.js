import mongoose from "mongoose";

const CareerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    department: {
      type: String,
      default: "Manufacturing",
      trim: true,
    },
    type: {
      type: String,
      default: "Full-time",
      trim: true,
    },
    experience: {
      type: String,
      default: "",
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    responsibilities: {
      type: [String],
      default: [],
    },
    qualifications: {
      type: [String],
      default: [],
    },
    skills: {
      type: [String],
      default: [],
    },
    emailSubject: {
      type: String,
      default: "",
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

CareerSchema.index({ isActive: 1, createdAt: -1 });

export const Career =
  mongoose.models.Career || mongoose.model("Career", CareerSchema);

