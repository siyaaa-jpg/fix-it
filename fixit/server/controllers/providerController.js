import { asyncHandler } from '../middleware/errorHandler.js';
import {
  listProviders,
  getProviderById,
  getServicesByProvider,
  getReviewsByProvider,
  getFeaturedProviders,
  getCategoryCounts,
} from '../data/repo.js';
import { CATEGORIES } from '../data/seedData.js';

// GET /api/providers?category=&q=&minRating=&maxPrice=&city=&sort=
export const getProviders = asyncHandler(async (req, res) => {
  const { category, q, minRating, maxPrice, city, sort } = req.query;
  const providers = await listProviders({ category, q, minRating, maxPrice, city, sort });
  res.json({ count: providers.length, providers });
});

// GET /api/providers/featured
export const getFeatured = asyncHandler(async (req, res) => {
  const limit = Number(req.query.limit) || 6;
  res.json({ providers: await getFeaturedProviders(limit) });
});

// GET /api/providers/categories
export const getCategories = asyncHandler(async (_req, res) => {
  const counts = await getCategoryCounts();
  res.json({
    categories: CATEGORIES.map((name) => ({ name, count: counts[name] || 0 })),
  });
});

// GET /api/providers/:id  (provider profile + services + reviews)
export const getProvider = asyncHandler(async (req, res) => {
  const provider = await getProviderById(req.params.id);
  if (!provider) {
    return res.status(404).json({ message: 'Provider not found.' });
  }
  const [services, reviews] = await Promise.all([
    getServicesByProvider(provider.id),
    getReviewsByProvider(provider.id),
  ]);
  res.json({ provider, services, reviews });
});
