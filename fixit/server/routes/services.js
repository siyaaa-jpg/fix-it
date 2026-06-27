import { Router } from 'express';
import { getService } from '../controllers/serviceController.js';

const router = Router();

router.get('/:id', getService);

export default router;
