import mongoose from 'mongoose';

const providerSchema = new mongoose.Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    category: { type: String, required: true, index: true },
    tagline: { type: String, default: '' },
    bio: { type: String, default: '' },
    avatar: { type: String, default: '' },
    city: { type: String, default: '' },
    area: { type: String, default: '' },
    rating: { type: Number, default: 0 },
    reviewsCount: { type: Number, default: 0 },
    priceFrom: { type: Number, default: 0 },
    experienceYears: { type: Number, default: 0 },
    jobsDone: { type: Number, default: 0 },
    verified: { type: Boolean, default: false },
    responseTime: { type: String, default: '' },
    availableToday: { type: Boolean, default: true },
    badges: { type: [String], default: [] },
    photos: { type: [String], default: [] },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Provider', providerSchema);
