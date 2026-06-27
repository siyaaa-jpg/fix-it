import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    _id: { type: String },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['customer', 'provider'], default: 'customer' },
    phone: { type: String, default: '' },
    providerId: { type: String, default: null },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.model('User', userSchema);
