import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import { connectDB, getMode } from './config/db.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

import authRoutes from './routes/auth.js';
import providerRoutes from './routes/providers.js';
import serviceRoutes from './routes/services.js';
import bookingRoutes from './routes/bookings.js';
import reviewRoutes from './routes/reviews.js';

const app = express();
const PORT = process.env.PORT || 5000;

// --- CORS (allow the Vite dev server) -------------------------------------
const allowedOrigins = (process.env.CLIENT_ORIGIN || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin(origin, cb) {
      // Allow tools without an Origin header (curl, Postman) and listed origins.
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      return cb(null, true); // permissive in demo; tighten for production
    },
    credentials: true,
  })
);

app.use(express.json());

// --- Health / info --------------------------------------------------------
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', mode: getMode(), time: new Date().toISOString() });
});

app.get('/api', (_req, res) => {
  res.json({
    name: 'FixIt API',
    version: '1.0.0',
    mode: getMode(),
    endpoints: [
      'POST   /api/auth/signup',
      'POST   /api/auth/login',
      'GET    /api/auth/me',
      'GET    /api/providers',
      'GET    /api/providers/featured',
      'GET    /api/providers/categories',
      'GET    /api/providers/:id',
      'GET    /api/services/:id',
      'GET    /api/reviews/provider/:providerId',
      'POST   /api/reviews',
      'POST   /api/bookings',
      'GET    /api/bookings',
      'GET    /api/bookings/provider',
      'GET    /api/bookings/:id',
      'PATCH  /api/bookings/:id/status',
      'POST   /api/bookings/:id/advance',
      'PATCH  /api/bookings/:id/reviewed',
    ],
  });
});

// --- API routes -----------------------------------------------------------
app.use('/api/auth', authRoutes);
app.use('/api/providers', providerRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/reviews', reviewRoutes);

// --- Errors ---------------------------------------------------------------
app.use(notFound);
app.use(errorHandler);

// --- Start ----------------------------------------------------------------
async function start() {
  await connectDB();
  app.listen(PORT, () => {
    console.log('');
    console.log('  ┌─────────────────────────────────────────────┐');
    console.log('  │   FixIt API is live                           │');
    console.log(`  │   → http://localhost:${PORT}/api                 │`);
    console.log(`  │   → mode: ${getMode().padEnd(7)}                          │`);
    console.log('  └─────────────────────────────────────────────┘');
    console.log('');
  });
}

start();
