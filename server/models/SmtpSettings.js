import mongoose from "mongoose";

const SmtpSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "smtp",
      unique: true,
      immutable: true,
    },
    host: { type: String, default: "", trim: true },
    port: { type: Number, default: 587 },
    encryption: {
      type: String,
      enum: ["tls", "ssl", "none"],
      default: "tls",
    },
    username: { type: String, default: "", trim: true },
    password: { type: String, default: "" },
    fromName: { type: String, default: "", trim: true },
    fromEmail: { type: String, default: "", trim: true },
    receiverEmail: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

export const SmtpSettings =
  mongoose.models.SmtpSettings ||
  mongoose.model("SmtpSettings", SmtpSettingsSchema);

