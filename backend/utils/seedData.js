import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Car from '../models/Car.js';
import dotenv from 'dotenv';

dotenv.config();

// Sample car data
const sampleCars = [
  {
    name: 'Toyota Camry',
    brand: 'Toyota',
    model: 'Camry',
    year: 2023,
    category: 'midsize',
    transmission: 'automatic',
    fuelType: 'gasoline',
    seats: 5,
    doors: 4,
    price: 25000,
    pricePerDay: 45,
    pricePerWeek: 280,
    pricePerMonth: 1100,
    mileage: 15000,
    mileageLimit: 100,
    color: 'Silver',
    licensePlate: 'ABC123',
    vin: '1HGBH41JXMN109186',
    images: [
      {
        url: '/images/cars/toyota-camry.jpg',
        alt: 'Toyota Camry',
        isPrimary: true
      }
    ],
    features: ['air-conditioning', 'bluetooth', 'backup-camera', 'cruise-control'],
    description: 'Reliable and comfortable midsize sedan perfect for daily commuting and family trips.',
    specifications: {
      engine: {
        size: '2.5L',
        cylinders: 4,
        horsepower: 203,
        torque: 184
      },
      dimensions: {
        length: 192.1,
        width: 72.4,
        height: 56.9,
        wheelbase: 111.2
      },
      weight: 3310,
      fuelCapacity: 13.2,
      trunkCapacity: 15.1
    },
    location: {
      address: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001'
    },
    status: 'available',
    isActive: true,
    tags: ['reliable', 'fuel-efficient', 'family-friendly']
  },
  {
    name: 'Honda Civic',
    brand: 'Honda',
    model: 'Civic',
    year: 2023,
    category: 'compact',
    transmission: 'automatic',
    fuelType: 'gasoline',
    seats: 5,
    doors: 4,
    price: 22000,
    pricePerDay: 40,
    pricePerWeek: 250,
    pricePerMonth: 950,
    mileage: 12000,
    mileageLimit: 100,
    color: 'Blue',
    licensePlate: 'XYZ789',
    vin: '2T1BURHE0JC123456',
    images: [
      {
        url: '/images/cars/honda-civic.jpg',
        alt: 'Honda Civic',
        isPrimary: true
      }
    ],
    features: ['air-conditioning', 'bluetooth', 'backup-camera', 'apple-carplay'],
    description: 'Sporty and efficient compact car with excellent fuel economy and modern features.',
    specifications: {
      engine: {
        size: '2.0L',
        cylinders: 4,
        horsepower: 158,
        torque: 138
      },
      dimensions: {
        length: 184.0,
        width: 70.9,
        height: 55.7,
        wheelbase: 107.7
      },
      weight: 2877,
      fuelCapacity: 12.4,
      trunkCapacity: 14.8
    },
    location: {
      address: '456 Oak Avenue',
      city: 'Los Angeles',
      state: 'CA',
      zipCode: '90210'
    },
    status: 'available',
    isActive: true,
    tags: ['sporty', 'efficient', 'modern']
  },
  {
    name: 'BMW 3 Series',
    brand: 'BMW',
    model: '3 Series',
    year: 2023,
    category: 'luxury',
    transmission: 'automatic',
    fuelType: 'gasoline',
    seats: 5,
    doors: 4,
    price: 45000,
    pricePerDay: 85,
    pricePerWeek: 550,
    pricePerMonth: 2100,
    mileage: 8000,
    mileageLimit: 150,
    color: 'Black',
    licensePlate: 'BMW001',
    vin: 'WBA8E9G50JNT12345',
    images: [
      {
        url: '/images/cars/bmw-3series.jpg',
        alt: 'BMW 3 Series',
        isPrimary: true
      }
    ],
    features: ['air-conditioning', 'bluetooth', 'backup-camera', 'heated-seats', 'leather-seats', 'sunroof'],
    description: 'Premium luxury sedan with exceptional performance, comfort, and cutting-edge technology.',
    specifications: {
      engine: {
        size: '2.0L',
        cylinders: 4,
        horsepower: 255,
        torque: 295
      },
      dimensions: {
        length: 185.9,
        width: 71.9,
        height: 56.8,
        wheelbase: 112.2
      },
      weight: 3582,
      fuelCapacity: 15.6,
      trunkCapacity: 17.0
    },
    location: {
      address: '789 Luxury Lane',
      city: 'Miami',
      state: 'FL',
      zipCode: '33101'
    },
    status: 'available',
    isActive: true,
    tags: ['luxury', 'performance', 'premium']
  },
  {
    name: 'Ford Escape',
    brand: 'Ford',
    model: 'Escape',
    year: 2023,
    category: 'suv',
    transmission: 'automatic',
    fuelType: 'hybrid',
    seats: 5,
    doors: 4,
    price: 32000,
    pricePerDay: 60,
    pricePerWeek: 380,
    pricePerMonth: 1400,
    mileage: 10000,
    mileageLimit: 120,
    color: 'White',
    licensePlate: 'FORD456',
    vin: '1FMCU0F75JUA78901',
    images: [
      {
        url: '/images/cars/ford-escape.jpg',
        alt: 'Ford Escape',
        isPrimary: true
      }
    ],
    features: ['air-conditioning', 'bluetooth', 'backup-camera', 'all-wheel-drive', 'usb-charging'],
    description: 'Versatile SUV with hybrid technology, perfect for both city driving and outdoor adventures.',
    specifications: {
      engine: {
        size: '2.5L',
        cylinders: 4,
        horsepower: 200,
        torque: 155
      },
      dimensions: {
        length: 181.3,
        width: 74.1,
        height: 66.1,
        wheelbase: 106.7
      },
      weight: 3638,
      fuelCapacity: 14.3,
      trunkCapacity: 33.5
    },
    location: {
      address: '321 Adventure Road',
      city: 'Denver',
      state: 'CO',
      zipCode: '80202'
    },
    status: 'available',
    isActive: true,
    tags: ['suv', 'hybrid', 'versatile']
  },
  {
    name: 'Tesla Model 3',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2023,
    category: 'electric',
    transmission: 'automatic',
    fuelType: 'electric',
    seats: 5,
    doors: 4,
    price: 42000,
    pricePerDay: 80,
    pricePerWeek: 520,
    pricePerMonth: 2000,
    mileage: 5000,
    mileageLimit: 200,
    color: 'Red',
    licensePlate: 'TESLA1',
    vin: '5YJ3E1EA0JF123456',
    images: [
      {
        url: '/images/cars/tesla-model3.jpg',
        alt: 'Tesla Model 3',
        isPrimary: true
      }
    ],
    features: ['air-conditioning', 'bluetooth', 'backup-camera', 'autopilot', 'wifi-hotspot'],
    description: 'Electric vehicle with cutting-edge technology, instant acceleration, and zero emissions.',
    specifications: {
      engine: {
        size: 'Electric',
        cylinders: 0,
        horsepower: 283,
        torque: 330
      },
      dimensions: {
        length: 184.8,
        width: 72.8,
        height: 56.8,
        wheelbase: 113.2
      },
      weight: 3844,
      fuelCapacity: 75, // kWh battery
      trunkCapacity: 15.0
    },
    location: {
      address: '654 Tech Boulevard',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102'
    },
    status: 'available',
    isActive: true,
    tags: ['electric', 'tech', 'sustainable']
  }
];

// Sample admin user
const adminUser = {
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@carrental.com',
  password: 'Admin123!',
  phone: '+1234567890',
  dateOfBirth: new Date('1990-01-01'),
  role: 'admin',
  isEmailVerified: true,
  isActive: true
};

// Sample manager user
const managerUser = {
  firstName: 'Manager',
  lastName: 'User',
  email: 'manager@carrental.com',
  password: 'Manager123!',
  phone: '+1234567891',
  dateOfBirth: new Date('1985-05-15'),
  role: 'manager',
  isEmailVerified: true,
  isActive: true
};

// Sample customer user
const customerUser = {
  firstName: 'John',
  lastName: 'Doe',
  email: 'customer@example.com',
  password: 'Customer123!',
  phone: '+1234567892',
  dateOfBirth: new Date('1995-08-20'),
  role: 'customer',
  isEmailVerified: true,
  isActive: true
};

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/car_rental_db');
    console.log('Connected to MongoDB');

    // Drop the entire database to remove any cached indexes
    await mongoose.connection.dropDatabase();
    console.log('Dropped existing database');

    // Clear existing data
    await User.deleteMany({});
    await Car.deleteMany({});
    console.log('Cleared existing data');

    // Create users
    const admin = await User.create(adminUser);
    const manager = await User.create(managerUser);
    const customer = await User.create(customerUser);
    console.log('Created users:', { admin: admin.email, manager: manager.email, customer: customer.email });

    // Create cars
    const cars = await Car.create(sampleCars);
    console.log(`Created ${cars.length} cars`);

    console.log('Database seeded successfully!');
    console.log('\nSample login credentials:');
    console.log('Admin:', adminUser.email, 'Password:', adminUser.password);
    console.log('Manager:', managerUser.email, 'Password:', managerUser.password);
    console.log('Customer:', customerUser.email, 'Password:', customerUser.password);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase();
}

export { seedDatabase, sampleCars, adminUser, managerUser, customerUser }; 