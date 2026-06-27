import mongoose from 'mongoose';

const statusStepSchema = new mongoose.Schema(
  {
    status: { type: String, required: true },
    at: { type: String, required: true },
  },
  { _id: false }
);

const addressSchema = new mongoose.Schema(
  {
    line1: { type: String, default: '' },
    city: { type: String, default: '' },
    pincode: { type: String, default: '' },
  },
  { _id: false }
);

export const BOOKING_STATUSES = [
  'requested',
  'confirmed',
  'on_the_way',
  'in_progress',
  'completed',
  'cancelled',
];

const bookingSchema = new mongoose.Schema(
  {
    _id: { type: String },
    userId: { type: String, required: true, index: true },
    providerId: { type: String, required: true },
    providerName: { type: String, default: '' },
    providerAvatar: { type: String, default: '' },
    category: { type: String, default: '' },
    serviceId: { type: String, required: true },
    serviceTitle: { type: String, default: '' },
    price: { type: Number, default: 0 },
    date: { type: String, required: true },
    slot: { type: String, required: true },
    address: { type: addressSchema, default: () => ({}) },
    status: { type: String, enum: BOOKING_STATUSES, default: 'requested' },
    statusHistory: { type: [statusStepSchema], default: [] },
    reviewed: { type: Boolean, default: false },
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  { versionKey: false }
);

export default mongoose.model('Booking', bookingSchema);
