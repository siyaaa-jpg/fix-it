import { asyncHandler } from '../middleware/errorHandler.js';
import {
  createBooking as repoCreateBooking,
  getBookingsByUser,
  getBookingsByProvider,
  getBookingById,
  setBookingStatus,
  updateBooking,
  getServiceById,
  getProviderById,
} from '../data/repo.js';

const FLOW = ['requested', 'confirmed', 'on_the_way', 'in_progress', 'completed'];

const owns = (user, booking) =>
  booking.userId === user.id || (user.providerId && user.providerId === booking.providerId);

// POST /api/bookings
export const createBooking = asyncHandler(async (req, res) => {
  const { serviceId, date, slot, address } = req.body;
  if (!serviceId || !date || !slot) {
    return res.status(400).json({ message: 'Service, date and time slot are required.' });
  }
  if (!address || !address.line1 || !address.city) {
    return res.status(400).json({ message: 'A service address (line + city) is required.' });
  }

  const service = await getServiceById(serviceId);
  if (!service) {
    return res.status(404).json({ message: 'Selected service no longer exists.' });
  }
  const provider = await getProviderById(service.providerId);

  const booking = await repoCreateBooking({
    userId: req.user.id,
    providerId: provider.id,
    providerName: provider.name,
    providerAvatar: provider.avatar,
    category: service.category,
    serviceId: service.id,
    serviceTitle: service.title,
    price: service.price,
    date,
    slot,
    address,
  });

  res.status(201).json({ booking });
});

// GET /api/bookings  (current user's bookings)
export const getMyBookings = asyncHandler(async (req, res) => {
  res.json({ bookings: await getBookingsByUser(req.user.id) });
});

// GET /api/bookings/provider  (bookings for the logged-in provider)
export const getProviderBookings = asyncHandler(async (req, res) => {
  if (!req.user.providerId) {
    return res.status(403).json({ message: 'Only provider accounts can view incoming bookings.' });
  }
  res.json({ bookings: await getBookingsByProvider(req.user.providerId) });
});

// GET /api/bookings/:id
export const getBooking = asyncHandler(async (req, res) => {
  const booking = await getBookingById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (!owns(req.user, booking)) {
    return res.status(403).json({ message: 'You do not have access to this booking.' });
  }
  res.json({ booking });
});

// PATCH /api/bookings/:id/status  { status }
export const updateStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!FLOW.includes(status) && status !== 'cancelled') {
    return res.status(400).json({ message: 'Invalid booking status.' });
  }
  const booking = await getBookingById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (!owns(req.user, booking)) {
    return res.status(403).json({ message: 'You do not have access to this booking.' });
  }
  res.json({ booking: await setBookingStatus(booking.id, status) });
});

// POST /api/bookings/:id/advance  (simulate live tracking → next status)
export const advanceStatus = asyncHandler(async (req, res) => {
  const booking = await getBookingById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (!owns(req.user, booking)) {
    return res.status(403).json({ message: 'You do not have access to this booking.' });
  }
  if (booking.status === 'cancelled') {
    return res.status(400).json({ message: 'This booking was cancelled.' });
  }
  const idx = FLOW.indexOf(booking.status);
  if (idx < 0 || idx >= FLOW.length - 1) {
    return res.json({ booking }); // already completed
  }
  res.json({ booking: await setBookingStatus(booking.id, FLOW[idx + 1]) });
});

// PATCH /api/bookings/:id/reviewed  (mark that a review was left)
export const markReviewed = asyncHandler(async (req, res) => {
  const booking = await getBookingById(req.params.id);
  if (!booking) return res.status(404).json({ message: 'Booking not found.' });
  if (!owns(req.user, booking)) {
    return res.status(403).json({ message: 'You do not have access to this booking.' });
  }
  res.json({ booking: await updateBooking(booking.id, { reviewed: true }) });
});
