import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Setting up Car Rental Backend...\n');

// Check if .env file exists
const envPath = path.join(__dirname, '..', '.env');
const envExamplePath = path.join(__dirname, '..', 'env.example');

if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file from template...');
  
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ .env file created successfully');
  } else {
    console.log('❌ env.example file not found');
    process.exit(1);
  }
} else {
  console.log('✅ .env file already exists');
}

// Create uploads directory
const uploadsPath = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsPath)) {
  console.log('📁 Creating uploads directory...');
  fs.mkdirSync(uploadsPath, { recursive: true });
  console.log('✅ Uploads directory created');
} else {
  console.log('✅ Uploads directory already exists');
}

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.log('❌ Failed to install dependencies');
  process.exit(1);
}

// Check if MongoDB is running
console.log('\n🔍 Checking MongoDB connection...');
try {
  const mongoose = await import('mongoose');
  await mongoose.default.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental_db', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log('✅ MongoDB connection successful');
  await mongoose.default.disconnect();
} catch (error) {
  console.log('❌ MongoDB connection failed');
  console.log('Please make sure MongoDB is running on your system');
  console.log('You can install MongoDB from: https://docs.mongodb.com/manual/installation/');
  process.exit(1);
}

// Seed database
console.log('\n🌱 Seeding database...');
try {
  const { seedDatabase } = await import('../utils/seedData.js');
  await seedDatabase();
  console.log('✅ Database seeded successfully');
} catch (error) {
  console.log('❌ Failed to seed database:', error.message);
  process.exit(1);
}

console.log('\n🎉 Backend setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start the backend server: npm run dev');
console.log('2. The API will be available at: http://localhost:5000');
console.log('3. API documentation: http://localhost:5000/health');
console.log('\n🔑 Sample login credentials:');
console.log('Admin: admin@carrental.com / Admin123!');
console.log('Manager: manager@carrental.com / Manager123!');
console.log('Customer: customer@example.com / Customer123!');
console.log('\n📚 For more information, check the README.md file'); 