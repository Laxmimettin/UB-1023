const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function createDepartmentAccount() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected ✅');

    const email = 'dept@smartcity.com';
    const password = 'dept123';

    const existing = await User.findOne({ email });
    
    if (existing) {
      console.log('⏭️  Department account already exists');
      console.log('\n📧 Email: dept@smartcity.com');
      console.log('🔑 Password: dept123');
      console.log('\nLogin at: http://localhost:3000/department-login\n');
      process.exit(0);
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    await User.create({
      name: 'Department Manager',
      email: email,
      password: hashedPassword,
      role: 'department',
      department: null, // Can access all departments
    });

    console.log('✅ Department account created successfully!');
    console.log('\n📧 Email: dept@smartcity.com');
    console.log('🔑 Password: dept123');
    console.log('\nLogin at: http://localhost:3000/department-login');
    console.log('After login, select which department to manage\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

createDepartmentAccount();
