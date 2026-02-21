// Migration script to add isLocked field to existing complaints
// Run this once to update old complaints in the database

const mongoose = require("mongoose");
require("dotenv").config();

const Complaint = require("./models/Complaint");

async function migrateComplaints() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Update all complaints that don't have isLocked field
    const result = await Complaint.updateMany(
      { isLocked: { $exists: false } },
      { $set: { isLocked: false } }
    );

    console.log(`✅ Updated ${result.modifiedCount} complaints`);

    // Lock all complaints that are already resolved
    const lockResult = await Complaint.updateMany(
      { status: "Resolved", isLocked: false },
      { $set: { isLocked: true } }
    );

    console.log(`🔒 Locked ${lockResult.modifiedCount} resolved complaints`);

    console.log("✅ Migration completed successfully!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Migration failed:", err);
    process.exit(1);
  }
}

migrateComplaints();
