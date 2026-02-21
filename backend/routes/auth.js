const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// ================= REGISTER =================
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "citizen", // default role
    });

    res.status(201).json({
      message: "User registered successfully ✅",
    });
  } catch (error) {
    console.error("Register Error:", error.message);
    res.status(500).json({ message: "Server error during registration." });
  }
});

// ================= ADMIN REGISTRATION =================
router.post("/register-admin", async (req, res) => {
  try {
    const { name, email, password, adminKey } = req.body;

    // Validate admin key (set in env for security)
    if (adminKey !== process.env.ADMIN_KEY || !process.env.ADMIN_KEY) {
      return res.status(401).json({ message: "Invalid admin key." });
    }

    // Validation
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required." });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered." });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new admin user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
    });

    res.status(201).json({
      message: "Admin registered successfully ✅",
    });
  } catch (error) {
    console.error("Admin Register Error:", error.message);
    res.status(500).json({ message: "Server error during admin registration." });
  }
});

// ================= DEPARTMENT LEADER REGISTRATION =================
router.post("/register-department", async (req, res) => {
  try {
    const { name, email, password, department, adminKey } = req.body;

    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(401).json({ message: "Invalid admin key." });
    }

    if (!name || !email || !password || !department) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already registered." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "department",
      department,
    });

    res.status(201).json({
      message: "Department leader registered successfully ✅",
    });
  } catch (error) {
    console.error("Department Register Error:", error.message);
    res.status(500).json({ message: "Server error during registration." });
  }
});

// ================= LOGIN =================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required." });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password." });
    }

    // Create token (expires in 1 day)
    const token = jwt.sign(
      { id: user._id, role: user.role, department: user.department },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.status(200).json({
      token,
      role: user.role,
      department: user.department,
      message: "Login successful ✅",
    });
  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({ message: "Server error during login." });
  }
});

// ================= FORGOT PASSWORD - VERIFY EMAIL =================
router.post("/verify-email", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    res.status(200).json({
      message: "Email verified ✅",
      found: true,
    });
  } catch (error) {
    console.error("Verify Email Error:", error.message);
    res.status(500).json({ message: "Server error verifying email." });
  }
});

// ================= FORGOT PASSWORD - RESET PASSWORD =================
router.post("/reset-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      return res
        .status(400)
        .json({ message: "Email and new password are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found." });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    user.password = hashedPassword;
    await user.save();

    res.status(200).json({ message: "Password reset successfully ✅" });
  } catch (error) {
    console.error("Reset Password Error:", error.message);
    res.status(500).json({ message: "Server error resetting password." });
  }
});

// ================= DELETE ALL USERS =================
router.delete("/delete-all", async (req, res) => {
  try {
    const { adminKey } = req.body;
    
    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(401).json({ message: "Unauthorized" });
    }
    
    await User.deleteMany({});
    res.status(200).json({ message: "All users deleted successfully ✅" });
  } catch (error) {
    console.error("Delete All Users Error:", error.message);
    res.status(500).json({ message: "Server error deleting users." });
  }
});

module.exports = router;
