import { Router } from 'express';
import {
  getProviders,
  getProvider,
  getFeatured,
  getCategories,
} from '../controllers/providerController.js';

const router = Router();

// Specific routes before the dynamic :id route.
router.get('/featured', getFeatured);
router.get('/categories', getCategories);
router.get('/', getProviders);
router.get('/:id', getProvider);

export default router;
