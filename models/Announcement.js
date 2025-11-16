// models/Announcement.js
import mongoose from "mongoose";

const announcementSchema = new mongoose.Schema(
  {
    expiry: { type: Date },
    status: {
      type: String,
      enum: ["active", "hide", "expired"],
      default: "active",
      required: true
    },
    desc: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.models.Announcement ||
  mongoose.model("Announcement", announcementSchema);
