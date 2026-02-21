const router = require("express").Router();
const Complaint = require("../models/Complaint");
const auth = require("../middleware/auth");

// Function to auto-categorize complaint
function categorizeComplaint(text) {
  const lowerText = text.toLowerCase();

  // Check for street lights first (priority matching)
  if (lowerText.includes("street light") || lowerText.includes("streetlight") || 
      lowerText.includes("street lamp") || lowerText.includes("batti") || 
      lowerText.includes("deepa") || lowerText.includes("light") || 
      lowerText.includes("lamp") || lowerText.includes("bulb")) {
    return "Street Lights";
  }

  // Then check other categories
  const categories = {
    "Water & Sanitation": [
      "water", "sewage", "drainage", "pipe", "sewer", "flooding", "leak", "plumbing",
      "paani", "jal", "neer", "gutter", "nali", "sanitation", "toilet",
    ],
    "Electricity & Power": [
      "electricity", "power", "outage", "blackout", "electric", "voltage", "wire",
      "bijli", "current", "vidyut", "transformer",
    ],
    "Public Safety": [
      "safety", "crime", "theft", "police", "accident", "emergency", "danger",
      "suraksha", "chori", "apraadh", "security",
    ],
    "Waste Management": [
      "garbage", "trash", "waste", "dustbin", "litter", "dump", "recycle",
      "kachra", "kuppe", "gandagi", "rubbish",
    ],
    "Noise Pollution": [
      "noise", "sound", "loud", "music", "horn", "disturbance",
      "shor", "awaaz", "dhwani", "pollution",
    ],
    "Health & Hygiene": [
      "health", "disease", "hygiene", "medical", "clinic",
      "swasthya", "bimari", "aarogya", "hospital", "doctor",
    ],
    "Roads & Infrastructure": [
      "road", "pothole", "crack", "pavement", "bridge", "highway",
      "raste", "sadak", "khaddha", "raasta", "marg", "infrastructure",
    ],
  };

  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some((keyword) => lowerText.includes(keyword))) {
      return category;
    }
  }

  return "Roads & Infrastructure";
}

// Function to assign department based on category
function assignDepartment(category) {
  const departmentMap = {
    "Roads & Infrastructure": "Roads & Infrastructure",
    "Water & Sanitation": "Water & Sanitation",
    "Electricity & Power": "Electricity & Power",
    "Public Safety": "Police",
    "Waste Management": "Waste Management",
    "Noise Pollution": "Environment",
    "Street Lights": "Street Lights",
    "Health & Hygiene": "Health & Hygiene",
  };

  return departmentMap[category] || "Roads & Infrastructure";
}

// Create Complaint
router.post("/", auth, async (req, res) => {
  try {
    const { text, location } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Complaint text is required" });
    }

    // Auto-categorize the complaint
    const category = categorizeComplaint(text);
    const department = assignDepartment(category);

    const complaint = await Complaint.create({
      text,
      location,
      user: req.user.id,
      category,
      department,
      status: "Pending",
    });

    res.status(201).json({
      _id: complaint._id,
      text: complaint.text,
      category: complaint.category,
      department: complaint.department,
      status: complaint.status,
      message: "Complaint submitted successfully ✅",
    });
  } catch (err) {
    console.error("Complaint Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get All Complaints
router.get("/", async (req, res) => {
  try {
    const complaints = await Complaint.find().populate("user", "name email");
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get My Complaints (for logged-in user)
router.get("/my", auth, async (req, res) => {
  try {
    const complaints = await Complaint.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get Complaints by Department
router.get("/department/:dept", async (req, res) => {
  try {
    const complaints = await Complaint.find({
      department: req.params.dept,
    }).populate("user", "name email");
    res.json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update Complaint Status
router.put("/:id", async (req, res) => {
  try {
    const { status, resolution, assignedTo } = req.body;

    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }

    // Check if locked (handle old complaints without isLocked field)
    if (complaint.isLocked === true) {
      return res.status(403).json({ error: "Cannot modify resolved complaint" });
    }

    complaint.status = status;
    if (resolution) complaint.resolution = resolution;
    if (assignedTo) complaint.assignedTo = assignedTo;
    
    if (status === "Resolved") {
      complaint.isLocked = true;
    }
    
    await complaint.save();

    res.json(complaint);
  } catch (err) {
    console.error("Update status error:", err);
    res.status(500).json({ error: err.message });
  }
});

// User Report Status
router.post("/:id/report", auth, async (req, res) => {
  try {
    const { reportedStatus } = req.body;
    const complaint = await Complaint.findById(req.params.id);
    
    if (!complaint) {
      return res.status(404).json({ error: "Complaint not found" });
    }
    
    if (complaint.user.toString() !== req.user.id) {
      return res.status(403).json({ error: "Not authorized" });
    }

    // Check if locked (handle old complaints without isLocked field)
    if (complaint.isLocked === true) {
      return res.status(403).json({ error: "Cannot modify resolved complaint" });
    }

    complaint.status = reportedStatus;
    complaint.userReportedStatus = reportedStatus;
    complaint.lastReportedAt = new Date();
    
    if (reportedStatus === "Resolved") {
      complaint.isLocked = true;
    }
    
    await complaint.save();

    res.json({ message: "Status updated successfully", complaint });
  } catch (err) {
    console.error("Report status error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Delete All Complaints
router.delete("/delete-all", async (req, res) => {
  try {
    const { adminKey } = req.body;
    
    if (adminKey !== process.env.ADMIN_KEY) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    
    await Complaint.deleteMany({});
    res.status(200).json({ message: "All complaints deleted successfully ✅" });
  } catch (err) {
    console.error("Delete All Complaints Error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
