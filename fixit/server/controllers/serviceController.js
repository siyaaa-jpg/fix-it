import { asyncHandler } from '../middleware/errorHandler.js';
import { getServiceById, getProviderById } from '../data/repo.js';

// GET /api/services/:id  (service + its provider)
export const getService = asyncHandler(async (req, res) => {
  const service = await getServiceById(req.params.id);
  if (!service) {
    return res.status(404).json({ message: 'Service not found.' });
  }
  const provider = await getProviderById(service.providerId);
  res.json({ service, provider });
});
