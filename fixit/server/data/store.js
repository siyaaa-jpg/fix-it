// In-memory data store used as a zero-setup fallback when MongoDB is
// unavailable. It mirrors the shape of the Mongoose collections so the
// repository layer can treat both modes identically.

import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import {
  users as seedUsers,
  providers as seedProviders,
  services as seedServices,
  reviews as seedReviews,
  bookings as seedBookings,
} from './seedData.js';

const clone = (v) => JSON.parse(JSON.stringify(v));

export const genId = () => randomUUID();

// The live collections (populated by seed()).
export const collections = {
  users: [],
  providers: [],
  services: [],
  reviews: [],
  bookings: [],
};

let seeded = false;

export function seedStore() {
  collections.providers = clone(seedProviders);
  collections.services = clone(seedServices);
  collections.reviews = clone(seedReviews);
  collections.bookings = clone(seedBookings);

  // Hash passwords for the demo users.
  collections.users = seedUsers.map((u) => {
    const { password, ...rest } = u;
    return { ...clone(rest), passwordHash: bcrypt.hashSync(password, 10) };
  });

  seeded = true;
  return {
    users: collections.users.length,
    providers: collections.providers.length,
    services: collections.services.length,
    reviews: collections.reviews.length,
    bookings: collections.bookings.length,
  };
}

export function ensureSeeded() {
  if (!seeded) seedStore();
}
