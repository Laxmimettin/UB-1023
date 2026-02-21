const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: [
        "Roads & Infrastructure",
        "Water & Sanitation",
        "Electricity & Power",
        "Public Safety",
        "Waste Management",
        "Noise Pollution",
        "Street Lights",
        "Health & Hygiene",
      ],
      required: true,
    },
    department: {
      type: String,
      enum: [
        "Roads & Infrastructure",
        "Water & Sanitation",
        "Electricity & Power",
        "Police",
        "Waste Management",
        "Environment",
        "Street Lights",
        "Health & Hygiene",
      ],
      required: true,
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High", "Urgent"],
      default: "Medium",
    },
    location: {
      lat: Number,
      lng: Number,
      district: String,
      city: String,
      village: String,
      address: String,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    assignedTo: {
      type: String,
      default: null,
    },
    resolution: {
      type: String,
      default: null,
    },
    userReportedStatus: {
      type: String,
      default: null,
    },
    lastReportedAt: {
      type: Date,
      default: null,
    },
    isLocked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Complaint", complaintSchema);
