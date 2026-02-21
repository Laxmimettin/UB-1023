// Script to delete ALL data - users and complaints
const mongoose = require("mongoose");
require("dotenv").config();

const User = require("./models/User");
const Complaint = require("./models/Complaint");

async function resetDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
    console.log("\n⚠️  WARNING: This will delete ALL users and complaints!");
    console.log("⏳ Starting deletion in 3 seconds...\n");

    // Wait 3 seconds
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Delete all complaints
    const complaintsResult = await Complaint.deleteMany({});
    console.log(`🗑️  Deleted ${complaintsResult.deletedCount} complaints`);

    // Delete all users
    const usersResult = await User.deleteMany({});
    console.log(`🗑️  Deleted ${usersResult.deletedCount} users`);

    console.log("\n" + "=".repeat(50));
    console.log("✅ Database completely reset!");
    console.log("=".repeat(50));
    console.log("📊 Total deleted:");
    console.log(`   - Users: ${usersResult.deletedCount}`);
    console.log(`   - Complaints: ${complaintsResult.deletedCount}`);
    console.log("\n🎉 Ready for fresh start!");
    console.log("   1. Clear browser cache (Ctrl+Shift+Delete)");
    console.log("   2. Or visit: http://localhost:3000/clear-session");
    console.log("   3. Register new users");
    console.log("   4. Create admin account");
    console.log("   5. Submit new complaints");
    console.log("=".repeat(50) + "\n");

    process.exit(0);
  } catch (err) {
    console.error("\n❌ Reset failed:", err);
    process.exit(1);
  }
}

resetDatabase();
