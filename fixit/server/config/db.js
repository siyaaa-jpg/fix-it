// Database bootstrap with graceful in-memory fallback.
//
// We try to connect to MongoDB using MONGO_URI. If that is missing or the
// connection fails (e.g. Mongo isn't installed), we transparently switch to
// an in-memory store seeded with demo data so the app runs with ZERO setup.

import mongoose from 'mongoose';
import { seedStore } from '../data/store.js';

const state = {
  // 'mongo' once connected to a real database, 'memory' for the fallback.
  mode: 'memory',
};

export const getMode = () => state.mode;
export const isMongo = () => state.mode === 'mongo';

export async function connectDB() {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    state.mode = 'memory';
    const counts = seedStore();
    console.log('🟡 No MONGO_URI set — running with IN-MEMORY store (demo mode).');
    console.log(`   Seeded: ${counts.providers} providers, ${counts.services} services, ${counts.reviews} reviews, ${counts.users} users.`);
    return state.mode;
  }

  try {
    // Fail fast instead of hanging for 30s when Mongo isn't running.
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    state.mode = 'mongo';
    console.log(`🟢 Connected to MongoDB — running with PERSISTENT store.`);
    console.log(`   ${uri.replace(/\/\/([^@]+)@/, '//***@')}`);
    return state.mode;
  } catch (err) {
    state.mode = 'memory';
    const counts = seedStore();
    console.log('🟡 Could not reach MongoDB — falling back to IN-MEMORY store (demo mode).');
    console.log(`   Reason: ${err.message}`);
    console.log(`   Seeded: ${counts.providers} providers, ${counts.services} services, ${counts.reviews} reviews, ${counts.users} users.`);
    return state.mode;
  }
}
