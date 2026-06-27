import { Router } from 'express';
import { getProviderReviews, createReview } from '../controllers/reviewController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/provider/:providerId', getProviderReviews);
router.post('/', requireAuth, createReview);

export default router;
