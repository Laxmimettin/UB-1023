const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

mongoose.connect(process.env.MONGO_URI);

async function createAdmin() {
  try {
    const existingAdmin = await User.findOne({ email: "admin@smartcity.com" });
    
    if (existingAdmin) {
      console.log("❌ Admin already exists!");
      console.log("Email: admin@smartcity.com");
      console.log("Role:", existingAdmin.role);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = await User.create({
      name: "Admin",
      email: "admin@smartcity.com",
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin created successfully!");
    console.log("Email: admin@smartcity.com");
    console.log("Password: admin123");
    console.log("Role:", admin.role);
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

createAdmin();
