import { asyncHandler } from '../middleware/errorHandler.js';
import {
  createReview as repoCreateReview,
  getReviewsByProvider,
  getProviderById,
} from '../data/repo.js';

// GET /api/reviews/provider/:providerId
export const getProviderReviews = asyncHandler(async (req, res) => {
  res.json({ reviews: await getReviewsByProvider(req.params.providerId) });
});

// POST /api/reviews  { providerId, rating, comment }
export const createReview = asyncHandler(async (req, res) => {
  const { providerId, rating, comment } = req.body;
  if (!providerId || !rating) {
    return res.status(400).json({ message: 'Provider and rating are required.' });
  }
  const numericRating = Number(rating);
  if (numericRating < 1 || numericRating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
  }
  const provider = await getProviderById(providerId);
  if (!provider) {
    return res.status(404).json({ message: 'Provider not found.' });
  }

  const review = await repoCreateReview({
    providerId,
    userId: req.user.id,
    userName: req.user.name,
    rating: numericRating,
    comment,
  });

  res.status(201).json({ review });
});
