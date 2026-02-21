// Script to delete all old complaint data
const mongoose = require("mongoose");
require("dotenv").config();

const Complaint = require("./models/Complaint");

async function clearAllComplaints() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
    console.log("\n⚠️  WARNING: This will delete ALL complaints!");
    console.log("⏳ Starting deletion in 3 seconds...\n");

    // Wait 3 seconds
    await new Promise(resolve => setTimeout(resolve, 3000));

    const result = await Complaint.deleteMany({});
    
    console.log("=".repeat(50));
    console.log("🗑️  All complaints deleted!");
    console.log("=".repeat(50));
    console.log(`📊 Total deleted: ${result.deletedCount} complaints`);
    console.log("✅ Database is now clean and ready for new data");
    console.log("=".repeat(50) + "\n");

    process.exit(0);
  } catch (err) {
    console.error("\n❌ Deletion failed:", err);
    process.exit(1);
  }
}

clearAllComplaints();
