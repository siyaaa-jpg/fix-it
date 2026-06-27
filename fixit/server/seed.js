// Seeds a real MongoDB instance with the demo dataset.
//
//   npm run seed
//
// Requires a reachable MONGO_URI in .env. (If you just want to run the app
// without MongoDB, you don't need this — the server seeds an in-memory store
// automatically.)

import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';

import User from './models/User.js';
import Provider from './models/Provider.js';
import Service from './models/Service.js';
import Review from './models/Review.js';
import Booking from './models/Booking.js';

import {
  users as seedUsers,
  providers as seedProviders,
  services as seedServices,
  reviews as seedReviews,
  bookings as seedBookings,
} from './data/seedData.js';

const withId = ({ id, ...rest }) => ({ _id: id, ...rest });

async function run() {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('✖ MONGO_URI is not set. Add it to server/.env to seed MongoDB.');
    process.exit(1);
  }

  console.log('Connecting to MongoDB…');
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
  console.log('Connected. Clearing existing collections…');

  await Promise.all([
    User.deleteMany({}),
    Provider.deleteMany({}),
    Service.deleteMany({}),
    Review.deleteMany({}),
    Booking.deleteMany({}),
  ]);

  console.log('Inserting demo data…');

  const users = await Promise.all(
    seedUsers.map(async ({ id, password, ...rest }) => ({
      _id: id,
      ...rest,
      passwordHash: await bcrypt.hash(password, 10),
    }))
  );

  await User.insertMany(users);
  await Provider.insertMany(seedProviders.map(withId));
  await Service.insertMany(seedServices.map(withId));
  await Review.insertMany(seedReviews.map(withId));
  await Booking.insertMany(seedBookings.map(withId));

  console.log('');
  console.log('✅ Seed complete:');
  console.log(`   ${seedProviders.length} providers`);
  console.log(`   ${seedServices.length} services`);
  console.log(`   ${seedReviews.length} reviews`);
  console.log(`   ${seedUsers.length} users`);
  console.log(`   ${seedBookings.length} bookings`);
  console.log('');
  console.log('Demo logins:');
  console.log('   customer@fixit.dev / password123');
  console.log('   provider@fixit.dev / password123');

  await mongoose.disconnect();
  process.exit(0);
}

run().catch((err) => {
  console.error('✖ Seed failed:', err.message);
  process.exit(1);
});
