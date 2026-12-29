import mongoose from "mongoose";

const AdminAccountSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "primary-admin",
      unique: true,
      immutable: true,
    },
    username: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

export const AdminAccount =
  mongoose.models.AdminAccount ||
  mongoose.model("AdminAccount", AdminAccountSchema);

