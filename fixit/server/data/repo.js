// Repository layer.
//
// Every controller talks to the database through these functions so it never
// needs to know whether we're backed by MongoDB or the in-memory store.
// Both branches return plain objects shaped as { id, ...fields }.

import { isMongo } from '../config/db.js';
import { collections, genId } from './store.js';

import User from '../models/User.js';
import Provider from '../models/Provider.js';
import Service from '../models/Service.js';
import Review from '../models/Review.js';
import Booking from '../models/Booking.js';

// --- helpers --------------------------------------------------------------

const clone = (v) => (v == null ? v : JSON.parse(JSON.stringify(v)));

// Map a Mongo lean doc { _id, ... } to { id, ... }.
const fromMongo = (doc) => {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { id: _id, ...rest };
};

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const sortProviders = (arr, sort) => {
  const a = [...arr];
  switch (sort) {
    case 'price_low':
      return a.sort((x, y) => x.priceFrom - y.priceFrom);
    case 'price_high':
      return a.sort((x, y) => y.priceFrom - x.priceFrom);
    case 'reviews':
      return a.sort((x, y) => y.reviewsCount - x.reviewsCount);
    case 'rating':
    default:
      return a.sort((x, y) => y.rating - x.rating || y.reviewsCount - x.reviewsCount);
  }
};

// --- Users ----------------------------------------------------------------

export async function findUserByEmail(email) {
  const e = String(email).toLowerCase().trim();
  if (isMongo()) return fromMongo(await User.findOne({ email: e }).lean());
  return clone(collections.users.find((u) => u.email.toLowerCase() === e)) || null;
}

export async function findUserById(id) {
  if (isMongo()) return fromMongo(await User.findById(id).lean());
  return clone(collections.users.find((u) => u.id === id)) || null;
}

export async function createUser(data) {
  const doc = {
    id: genId(),
    name: data.name,
    email: String(data.email).toLowerCase().trim(),
    passwordHash: data.passwordHash,
    role: data.role || 'customer',
    phone: data.phone || '',
    providerId: data.providerId || null,
  };
  if (isMongo()) {
    const created = await User.create({ _id: doc.id, ...stripId(doc) });
    return fromMongo(created.toObject());
  }
  collections.users.push(doc);
  return clone(doc);
}

const stripId = ({ id, ...rest }) => rest;

// --- Providers ------------------------------------------------------------

export async function listProviders(filters = {}) {
  const { category, q, minRating, maxPrice, city, sort } = filters;

  if (isMongo()) {
    const query = {};
    if (category && category !== 'all') query.category = category;
    if (city && city !== 'all') query.city = city;
    if (minRating) query.rating = { $gte: Number(minRating) };
    if (maxPrice) query.priceFrom = { $lte: Number(maxPrice) };
    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      query.$or = [{ name: rx }, { category: rx }, { area: rx }, { city: rx }, { tagline: rx }];
    }
    const sortMap = {
      price_low: { priceFrom: 1 },
      price_high: { priceFrom: -1 },
      reviews: { reviewsCount: -1 },
      rating: { rating: -1, reviewsCount: -1 },
    };
    const docs = await Provider.find(query)
      .sort(sortMap[sort] || sortMap.rating)
      .lean();
    return docs.map(fromMongo);
  }

  let list = collections.providers.slice();
  if (category && category !== 'all') list = list.filter((p) => p.category === category);
  if (city && city !== 'all') list = list.filter((p) => p.city === city);
  if (minRating) list = list.filter((p) => p.rating >= Number(minRating));
  if (maxPrice) list = list.filter((p) => p.priceFrom <= Number(maxPrice));
  if (q) {
    const term = q.toLowerCase();
    list = list.filter((p) =>
      [p.name, p.category, p.area, p.city, p.tagline]
        .filter(Boolean)
        .some((f) => f.toLowerCase().includes(term))
    );
  }
  return sortProviders(list, sort).map(clone);
}

export async function getProviderById(id) {
  if (isMongo()) return fromMongo(await Provider.findById(id).lean());
  return clone(collections.providers.find((p) => p.id === id)) || null;
}

export async function getFeaturedProviders(limit = 6) {
  const all = await listProviders({ sort: 'rating' });
  return all.slice(0, limit);
}

export async function getCategoryCounts() {
  const all = await listProviders({});
  const counts = {};
  all.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  return counts;
}

// --- Services -------------------------------------------------------------

export async function getServicesByProvider(providerId) {
  if (isMongo()) {
    const docs = await Service.find({ providerId }).lean();
    return docs.map(fromMongo);
  }
  return collections.services.filter((s) => s.providerId === providerId).map(clone);
}

export async function getServiceById(id) {
  if (isMongo()) return fromMongo(await Service.findById(id).lean());
  return clone(collections.services.find((s) => s.id === id)) || null;
}

// --- Reviews --------------------------------------------------------------

export async function getReviewsByProvider(providerId) {
  if (isMongo()) {
    const docs = await Review.find({ providerId }).lean();
    return docs
      .map(fromMongo)
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }
  return collections.reviews
    .filter((r) => r.providerId === providerId)
    .map(clone)
    .sort((a, b) => new Date(b.date) - new Date(a.date));
}

export async function createReview(data) {
  const review = {
    id: genId(),
    providerId: data.providerId,
    userId: data.userId || null,
    userName: data.userName,
    userAvatar:
      data.userAvatar ||
      `https://ui-avatars.com/api/?name=${encodeURIComponent(
        data.userName
      )}&background=E2E8F0&color=0F172A&bold=true&size=128&format=png`,
    rating: Number(data.rating),
    comment: data.comment || '',
    date: new Date().toISOString(),
  };

  if (isMongo()) {
    await Review.create({ _id: review.id, ...stripId(review) });
    const provider = await Provider.findById(data.providerId);
    if (provider) {
      const newCount = provider.reviewsCount + 1;
      provider.rating =
        Math.round(((provider.rating * provider.reviewsCount + review.rating) / newCount) * 10) / 10;
      provider.reviewsCount = newCount;
      await provider.save();
    }
  } else {
    collections.reviews.push(review);
    const provider = collections.providers.find((p) => p.id === data.providerId);
    if (provider) {
      const newCount = provider.reviewsCount + 1;
      provider.rating =
        Math.round(((provider.rating * provider.reviewsCount + review.rating) / newCount) * 10) / 10;
      provider.reviewsCount = newCount;
    }
  }
  return clone(review);
}

// --- Bookings -------------------------------------------------------------

export async function createBooking(data) {
  const now = new Date().toISOString();
  const booking = {
    id: genId(),
    userId: data.userId,
    providerId: data.providerId,
    providerName: data.providerName,
    providerAvatar: data.providerAvatar,
    category: data.category,
    serviceId: data.serviceId,
    serviceTitle: data.serviceTitle,
    price: Number(data.price),
    date: data.date,
    slot: data.slot,
    address: data.address || {},
    status: 'requested',
    statusHistory: [{ status: 'requested', at: now }],
    reviewed: false,
    createdAt: now,
  };

  if (isMongo()) {
    const created = await Booking.create({ _id: booking.id, ...stripId(booking) });
    return fromMongo(created.toObject());
  }
  collections.bookings.push(booking);
  return clone(booking);
}

export async function getBookingsByUser(userId) {
  if (isMongo()) {
    const docs = await Booking.find({ userId }).lean();
    return docs.map(fromMongo).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  return collections.bookings
    .filter((b) => b.userId === userId)
    .map(clone)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getBookingsByProvider(providerId) {
  if (isMongo()) {
    const docs = await Booking.find({ providerId }).lean();
    return docs.map(fromMongo).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  return collections.bookings
    .filter((b) => b.providerId === providerId)
    .map(clone)
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getBookingById(id) {
  if (isMongo()) return fromMongo(await Booking.findById(id).lean());
  return clone(collections.bookings.find((b) => b.id === id)) || null;
}

export async function updateBooking(id, updates) {
  if (isMongo()) {
    const doc = await Booking.findByIdAndUpdate(id, updates, { new: true }).lean();
    return fromMongo(doc);
  }
  const booking = collections.bookings.find((b) => b.id === id);
  if (!booking) return null;
  Object.assign(booking, updates);
  return clone(booking);
}

export async function setBookingStatus(id, status) {
  const at = new Date().toISOString();
  if (isMongo()) {
    const doc = await Booking.findByIdAndUpdate(
      id,
      { status, $push: { statusHistory: { status, at } } },
      { new: true }
    ).lean();
    return fromMongo(doc);
  }
  const booking = collections.bookings.find((b) => b.id === id);
  if (!booking) return null;
  booking.status = status;
  booking.statusHistory.push({ status, at });
  return clone(booking);
}
