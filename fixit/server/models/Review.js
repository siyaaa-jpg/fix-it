import mongoose from 'mongoose';

const reviewSchema = new mongoose.Schema(
  {
    _id: { type: String },
    providerId: { type: String, required: true, index: true },
    userId: { type: String, default: null },
    userName: { type: String, required: true },
    userAvatar: { type: String, default: '' },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, default: '' },
    date: { type: String, default: () => new Date().toISOString() },
  },
  { versionKey: false }
);

export default mongoose.model('Review', reviewSchema);
