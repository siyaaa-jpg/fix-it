import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    _id: { type: String },
    providerId: { type: String, required: true, index: true },
    category: { type: String, required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    durationMins: { type: Number, default: 60 },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('Service', serviceSchema);
