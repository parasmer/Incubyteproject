import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Sweet from '../models/Sweet.js';
import connectDB from '../config/database.js';

dotenv.config();

const sampleSweets = [
  {
    name: 'Chocolate Bar',
    category: 'chocolate',
    price: 5.99,
    quantity: 50,
    description: 'Rich and creamy milk chocolate bar',
    image: 'https://images.unsplash.com/photo-1606312619070-d48b4cbc6b3c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80',
  },
  {
    name: 'Gummy Bears',
    category: 'candy',
    price: 3.49,
    quantity: 100,
    description: 'Colorful and fruity gummy bear candies',
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?w=400&h=300&fit=crop',
  },
  {
    name: 'Chocolate Cake',
    category: 'cake',
    price: 24.99,
    quantity: 10,
    description: 'Decadent chocolate layer cake with frosting',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=300&fit=crop',
  },
  {
    name: 'Chocolate Chip Cookies',
    category: 'cookie',
    price: 4.99,
    quantity: 75,
    description: 'Freshly baked cookies with chocolate chips',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop',
  },
  {
    name: 'Vanilla Ice Cream',
    category: 'ice-cream',
    price: 6.99,
    quantity: 30,
    description: 'Creamy vanilla ice cream',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
  },
  {
    name: 'Dark Chocolate Truffles',
    category: 'chocolate',
    price: 12.99,
    quantity: 40,
    description: 'Luxurious dark chocolate truffles',
    image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=300&fit=crop',
  },
  {
    name: 'Lollipops',
    category: 'candy',
    price: 1.99,
    quantity: 200,
    description: 'Assorted fruit-flavored lollipops',
    image: 'https://images.unsplash.com/photo-1603532648955-039310d9ed75?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80',
  },
  {
    name: 'Red Velvet Cake',
    category: 'cake',
    price: 26.99,
    quantity: 8,
    description: 'Classic red velvet cake with cream cheese frosting',
    image: 'https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=400&h=300&fit=crop',
  },
  {
    name: 'Oreo Cookies',
    category: 'cookie',
    price: 3.99,
    quantity: 60,
    description: 'Classic chocolate sandwich cookies',
    image: 'https://images.unsplash.com/photo-1590080876612-9f387a686b4d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&h=300&q=80',
  },
  {
    name: 'Strawberry Ice Cream',
    category: 'ice-cream',
    price: 6.99,
    quantity: 25,
    description: 'Sweet strawberry ice cream with real fruit',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop',
  },
];

const seedSweets = async () => {
  try {
    await connectDB();
    console.log('Connected to database');

    // Clear existing sweets (optional - comment out if you want to keep existing data)
    const deleted = await Sweet.deleteMany({});
    console.log(`Deleted ${deleted.deletedCount} existing sweets`);

    // Insert sample sweets
    const sweets = await Sweet.insertMany(sampleSweets);
    console.log(`✅ Successfully seeded ${sweets.length} sweets!`);
    
    console.log('\nSeeded sweets:');
    sweets.forEach((sweet) => {
      console.log(`  - ${sweet.name} (${sweet.category}) - $${sweet.price} - Qty: ${sweet.quantity}`);
    });

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding sweets:', error.message);
    process.exit(1);
  }
};

seedSweets();

