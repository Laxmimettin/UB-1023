const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

const departments = [
  { name: 'Roads Manager', email: 'roads@dept.com', password: 'roads123', department: 'Roads & Infrastructure' },
  { name: 'Water Manager', email: 'water@dept.com', password: 'water123', department: 'Water & Sanitation' },
  { name: 'Electricity Manager', email: 'electricity@dept.com', password: 'electricity123', department: 'Electricity & Power' },
  { name: 'Police Manager', email: 'police@dept.com', password: 'police123', department: 'Police' },
  { name: 'Waste Manager', email: 'waste@dept.com', password: 'waste123', department: 'Waste Management' },
  { name: 'Environment Manager', email: 'environment@dept.com', password: 'environment123', department: 'Environment' },
  { name: 'Lights Manager', email: 'lights@dept.com', password: 'lights123', department: 'Street Lights' },
  { name: 'Health Manager', email: 'health@dept.com', password: 'health123', department: 'Health & Hygiene' },
];

async function createDepartments() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected ✅');

    for (const dept of departments) {
      const existing = await User.findOne({ email: dept.email });
      
      if (existing) {
        console.log(`⏭️  ${dept.department} already exists`);
        continue;
      }

      const hashedPassword = await bcrypt.hash(dept.password, 10);
      
      await User.create({
        name: dept.name,
        email: dept.email,
        password: hashedPassword,
        role: 'department',
        department: dept.department,
      });

      console.log(`✅ Created: ${dept.department} (${dept.email})`);
    }

    console.log('\n🎉 All department accounts created successfully!');
    console.log('\nLogin at: http://localhost:3000/department-login');
    console.log('Just select your department from dropdown and click login!\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createDepartments();
