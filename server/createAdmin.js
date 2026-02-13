const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const User = require('./models/User');

dotenv.config();

connectDB();

const createAdmin = async () => {
    try {
        const adminEmail = 'admin@example.com';
        const adminPassword = 'adminpassword123';

        // Check if admin already exists
        const existingAdmin = await User.findOne({ email: adminEmail });

        if (existingAdmin) {
            console.log('Admin user already exists');
            console.log(`Email: ${existingAdmin.email}`);
            console.log('Password: (existing password)');
            process.exit();
        }

        const adminUser = await User.create({
            name: 'Admin User',
            email: adminEmail,
            password: adminPassword,
            isAdmin: true,
        });

        console.log('Admin user created successfully');
        console.log(`Email: ${adminUser.email}`);
        console.log(`Password: ${adminPassword}`);

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

createAdmin();
