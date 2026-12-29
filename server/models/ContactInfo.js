import mongoose from "mongoose";

const ContactInfoSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "contact-info",
      unique: true,
      immutable: true,
    },
    infoTag: { type: String, default: "", trim: true },
    heading: { type: String, default: "", trim: true },
    sideHeading: { type: String, default: "", trim: true },
    sideDescription: { type: String, default: "", trim: true },
    address: { type: String, default: "", trim: true },
    phone: { type: String, default: "", trim: true },
    mobiles: { type: [String], default: [] },
    whatsapp: { type: String, default: "", trim: true },
    emails: { type: [String], default: [] },
    gstNo: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

if (
  mongoose.models.ContactInfo &&
  !mongoose.models.ContactInfo.schema.path("gstNo")
) {
  delete mongoose.models.ContactInfo;
}

export const ContactInfo =
  mongoose.models.ContactInfo ||
  mongoose.model("ContactInfo", ContactInfoSchema);

