import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import connectDB from '../config/database.js';

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const adminData = {
      username: process.argv[2] || 'admin',
      email: process.argv[3] || 'admin@example.com',
      password: process.argv[4] || 'admin123',
      role: 'admin',
    };

    // Check if admin already exists
    const existingAdmin = await User.findOne({
      $or: [{ email: adminData.email }, { username: adminData.username }],
    });

    if (existingAdmin) {
      // Update existing user to admin
      existingAdmin.role = 'admin';
      if (adminData.password) {
        existingAdmin.password = adminData.password;
      }
      await existingAdmin.save();
      console.log('✅ Existing user updated to admin:', {
        username: existingAdmin.username,
        email: existingAdmin.email,
        role: existingAdmin.role,
      });
    } else {
      // Create new admin
      const admin = await User.create(adminData);
      console.log('✅ Admin user created:', {
        username: admin.username,
        email: admin.email,
        role: admin.role,
      });
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin:', error.message);
    process.exit(1);
  }
};

createAdmin();

