import api from './client.js';

// --- Auth -----------------------------------------------------------------
export const authApi = {
  async signup(payload) {
    const { data } = await api.post('/auth/signup', payload);
    return data; // { token, user }
  },
  async login(payload) {
    const { data } = await api.post('/auth/login', payload);
    return data; // { token, user }
  },
  async me() {
    const { data } = await api.get('/auth/me');
    return data.user;
  },
};

// --- Providers ------------------------------------------------------------
export const providersApi = {
  async list(params = {}) {
    const { data } = await api.get('/providers', { params });
    return data; // { count, providers }
  },
  async featured(limit = 6) {
    const { data } = await api.get('/providers/featured', { params: { limit } });
    return data.providers;
  },
  async categories() {
    const { data } = await api.get('/providers/categories');
    return data.categories; // [{ name, count }]
  },
  async get(id) {
    const { data } = await api.get(`/providers/${id}`);
    return data; // { provider, services, reviews }
  },
};

// --- Services -------------------------------------------------------------
export const servicesApi = {
  async get(id) {
    const { data } = await api.get(`/services/${id}`);
    return data; // { service, provider }
  },
};

// --- Reviews --------------------------------------------------------------
export const reviewsApi = {
  async forProvider(providerId) {
    const { data } = await api.get(`/reviews/provider/${providerId}`);
    return data.reviews;
  },
  async create(payload) {
    const { data } = await api.post('/reviews', payload);
    return data.review;
  },
};

// --- Bookings -------------------------------------------------------------
export const bookingsApi = {
  async create(payload) {
    const { data } = await api.post('/bookings', payload);
    return data.booking;
  },
  async mine() {
    const { data } = await api.get('/bookings');
    return data.bookings;
  },
  async forProvider() {
    const { data } = await api.get('/bookings/provider');
    return data.bookings;
  },
  async get(id) {
    const { data } = await api.get(`/bookings/${id}`);
    return data.booking;
  },
  async setStatus(id, status) {
    const { data } = await api.patch(`/bookings/${id}/status`, { status });
    return data.booking;
  },
  async advance(id) {
    const { data } = await api.post(`/bookings/${id}/advance`);
    return data.booking;
  },
  async markReviewed(id) {
    const { data } = await api.patch(`/bookings/${id}/reviewed`);
    return data.booking;
  },
};
