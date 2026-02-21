// Migration script to update old categories and departments to new names
const mongoose = require("mongoose");
require("dotenv").config();

const Complaint = require("./models/Complaint");

async function migrateToNewNames() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");
    console.log("\n🔄 Starting migration...\n");

    // Category Migrations
    const categoryMigrations = [
      { old: "Roads", new: "Roads & Infrastructure" },
      { old: "Water", new: "Water & Sanitation" },
      { old: "Electricity", new: "Electricity & Power" },
      { old: "Safety", new: "Public Safety" },
      { old: "Garbage", new: "Waste Management" },
      { old: "Noise", new: "Noise Pollution" },
      { old: "Lights", new: "Street Lights" },
      { old: "Health", new: "Health & Hygiene" },
      { old: "Others", new: "Roads & Infrastructure" }, // Remove Others
    ];

    let totalCategoryUpdates = 0;
    for (const migration of categoryMigrations) {
      const result = await Complaint.updateMany(
        { category: migration.old },
        { $set: { category: migration.new } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ Category: "${migration.old}" → "${migration.new}" (${result.modifiedCount} complaints)`);
        totalCategoryUpdates += result.modifiedCount;
      }
    }

    console.log(`\n📊 Total category updates: ${totalCategoryUpdates}`);

    // Department Migrations
    console.log("\n🔄 Updating departments...\n");

    const departmentMigrations = [
      { old: "Roads", new: "Roads & Infrastructure" },
      { old: "Public Works", new: "Roads & Infrastructure" },
      { old: "Public Works Department", new: "Roads & Infrastructure" },
      { old: "Water", new: "Water & Sanitation" },
      { old: "Plumbing", new: "Water & Sanitation" },
      { old: "Electricity", new: "Electricity & Power" },
      { old: "Garbage", new: "Waste Management" },
      { old: "Waste", new: "Waste Management" },
      { old: "Health", new: "Health & Hygiene" },
      { old: "Lights", new: "Street Lights" },
      { old: "General Administration", new: "Roads & Infrastructure" }, // Remove General Admin
      { old: "Others", new: "Roads & Infrastructure" }, // Remove Others
    ];

    let totalDepartmentUpdates = 0;
    for (const migration of departmentMigrations) {
      const result = await Complaint.updateMany(
        { department: migration.old },
        { $set: { department: migration.new } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ Department: "${migration.old}" → "${migration.new}" (${result.modifiedCount} complaints)`);
        totalDepartmentUpdates += result.modifiedCount;
      }
    }

    console.log(`\n📊 Total department updates: ${totalDepartmentUpdates}`);

    // Summary
    console.log("\n" + "=".repeat(50));
    console.log("🎉 Migration completed successfully!");
    console.log("=".repeat(50));
    console.log(`📋 Categories updated: ${totalCategoryUpdates}`);
    console.log(`🏢 Departments updated: ${totalDepartmentUpdates}`);
    console.log(`✅ Total changes: ${totalCategoryUpdates + totalDepartmentUpdates}`);
    console.log("=".repeat(50) + "\n");

    process.exit(0);
  } catch (err) {
    console.error("\n❌ Migration failed:", err);
    process.exit(1);
  }
}

migrateToNewNames();
