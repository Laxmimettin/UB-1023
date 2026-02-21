const mongoose = require("mongoose");
require("dotenv").config();

const complaintSchema = new mongoose.Schema({
  text: String,
  category: String,
  department: String,
  status: String,
  location: Object,
  user: mongoose.Schema.Types.ObjectId,
  createdAt: Date,
  updatedAt: Date,
});

const Complaint = mongoose.model("Complaint", complaintSchema);

async function fixStreetLights() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const complaints = await Complaint.find({
      category: "Roads & Infrastructure",
    });

    let updated = 0;

    for (const complaint of complaints) {
      const text = complaint.text.toLowerCase();
      
      if (text.includes("street light") || text.includes("streetlight") || 
          text.includes("street lamp") || text.includes("batti") || 
          text.includes("deepa") || text.includes("light") || 
          text.includes("lamp") || text.includes("bulb")) {
        
        complaint.category = "Street Lights";
        complaint.department = "Street Lights";
        await complaint.save();
        updated++;
        console.log(`✅ Updated: ${complaint.text.substring(0, 50)}...`);
      }
    }

    console.log(`\n✅ Migration complete! Updated ${updated} complaints.`);
    process.exit(0);
  } catch (err) {
    console.error("Error:", err);
    process.exit(1);
  }
}

fixStreetLights();
