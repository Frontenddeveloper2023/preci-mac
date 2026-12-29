import mongoose from "mongoose";

const FooterContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "footer",
      unique: true,
      immutable: true,
    },
    description: { type: String, default: "" },
    capabilitiesTitle: { type: String, default: "Our Capabilities", trim: true },
    capabilities: { type: [String], default: [] },
    address: { type: String, default: "" },
    phone: { type: String, default: "", trim: true },
    emails: { type: [String], default: [] },
  },
  { timestamps: true }
);

export const FooterContent =
  mongoose.models.FooterContent ||
  mongoose.model("FooterContent", FooterContentSchema);

