const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function seedAccounts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected ✅\n');

    // Admin Account
    const adminEmail = 'admin@smartcity.com';
    const adminExists = await User.findOne({ email: adminEmail });
    
    if (!adminExists) {
      const hashedAdminPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        name: 'Admin',
        email: adminEmail,
        password: hashedAdminPassword,
        role: 'admin',
      });
      console.log('✅ Admin account created');
    } else {
      console.log('⏭️  Admin account already exists');
    }

    // Department Account
    const deptEmail = 'dept@smartcity.com';
    const deptExists = await User.findOne({ email: deptEmail });
    
    if (!deptExists) {
      const hashedDeptPassword = await bcrypt.hash('dept123', 10);
      await User.create({
        name: 'Department Manager',
        email: deptEmail,
        password: hashedDeptPassword,
        role: 'department',
        department: null,
      });
      console.log('✅ Department account created');
    } else {
      console.log('⏭️  Department account already exists');
    }

    console.log('\n📋 Default Accounts:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('👤 Admin Login:');
    console.log('   Email: admin@smartcity.com');
    console.log('   Password: admin123');
    console.log('   URL: http://localhost:3000/admin-login\n');
    
    console.log('🏢 Department Login:');
    console.log('   Email: dept@smartcity.com');
    console.log('   Password: dept123');
    console.log('   URL: http://localhost:3000/department-login\n');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

seedAccounts();
