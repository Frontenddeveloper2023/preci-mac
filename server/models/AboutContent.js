import mongoose from "mongoose";

const StatCardSchema = new mongoose.Schema(
  {
    label: { type: String, default: "", trim: true },
    value: { type: String, default: "", trim: true },
    suffix: { type: String, default: "", trim: true },
    subtitle: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const AboutContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "about",
      unique: true,
      immutable: true,
    },
    overview: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      image: { type: String, default: "", trim: true },
      content: { type: String, default: "" }, // Tiptap HTML
      stat1: {
        type: StatCardSchema,
        default: () => ({
          label: "ESTABLISHED",
          value: "2001",
          suffix: "",
          subtitle: "Bengaluru, India",
        }),
      },
      stat2: {
        type: StatCardSchema,
        default: () => ({
          label: "EXPERIENCE",
          value: "25",
          suffix: "+",
          subtitle: "Years of Excellence",
        }),
      },
    },
    principles: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      visionTitle: { type: String, default: "Our Vision", trim: true },
      visionDescription: { type: String, default: "", trim: true },
      missionTitle: { type: String, default: "Our Mission", trim: true },
      missionDescription: { type: String, default: "", trim: true },
      valuesTitle: { type: String, default: "Our Core Values", trim: true },
      valuesPoints: { type: [String], default: [] },
    },
    quality: {
      isVisible: { type: Boolean, default: true },
      infoTag: { type: String, default: "", trim: true },
      heading: { type: String, default: "", trim: true },
      description: { type: String, default: "", trim: true },
      points: { type: [String], default: [] },
      isoTag: { type: String, default: "", trim: true },
      isoTitle: { type: String, default: "", trim: true },
      isoBadge: { type: String, default: "", trim: true },
      mainImage: { type: String, default: "", trim: true },
      topImage: { type: String, default: "", trim: true },
      bottomImage: { type: String, default: "", trim: true },
    },
  },
  { timestamps: true }
);

export const AboutContent =
  mongoose.models.AboutContent ||
  mongoose.model("AboutContent", AboutContentSchema);

