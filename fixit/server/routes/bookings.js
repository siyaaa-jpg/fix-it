import { Router } from 'express';
import {
  createBooking,
  getMyBookings,
  getProviderBookings,
  getBooking,
  updateStatus,
  advanceStatus,
  markReviewed,
} from '../controllers/bookingController.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// All booking routes require authentication.
router.use(requireAuth);

router.post('/', createBooking);
router.get('/', getMyBookings);
router.get('/provider', getProviderBookings);
router.get('/:id', getBooking);
router.patch('/:id/status', updateStatus);
router.post('/:id/advance', advanceStatus);
router.patch('/:id/reviewed', markReviewed);

export default router;
