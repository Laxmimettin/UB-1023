// Migration script to update department names and remove Closed status
const mongoose = require("mongoose");
require("dotenv").config();

const Complaint = require("./models/Complaint");

async function cleanupComplaints() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Update Plumbing → Water
    const waterResult = await Complaint.updateMany(
      { department: "Plumbing" },
      { $set: { department: "Water" } }
    );
    console.log(`✅ Updated ${waterResult.modifiedCount} complaints: Plumbing → Water`);

    // Update Lights → Street Lights
    const lightsResult = await Complaint.updateMany(
      { department: "Lights" },
      { $set: { department: "Street Lights" } }
    );
    console.log(`✅ Updated ${lightsResult.modifiedCount} complaints: Lights → Street Lights`);

    // Remove Closed status (convert to Resolved and lock)
    const closedResult = await Complaint.updateMany(
      { status: "Closed" },
      { $set: { status: "Resolved", isLocked: true } }
    );
    console.log(`✅ Updated ${closedResult.modifiedCount} complaints: Closed → Resolved (Locked)`);

    console.log("\n🎉 Cleanup completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Cleanup failed:", err);
    process.exit(1);
  }
}

cleanupComplaints();
