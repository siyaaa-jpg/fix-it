import axios from 'axios';

// Base URL: prefer an explicit env override, otherwise use the Vite dev proxy
// ("/api" → http://localhost:5000) configured in vite.config.js.
const baseURL = import.meta.env.VITE_API_URL || '/api';

export const TOKEN_KEY = 'fixit_token';
export const USER_KEY = 'fixit_user';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach the JWT (if present) to every outgoing request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Normalise errors so the UI always gets a friendly `error.message`.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.response
        ? `Something went wrong (${error.response.status}).`
        : 'Cannot reach the server. Is the API running on port 5000?');

    // If the token went stale, clear it so the app falls back to logged-out.
    if (error.response?.status === 401) {
      const path = error.config?.url || '';
      const isAuthCall = path.includes('/auth/login') || path.includes('/auth/signup');
      if (!isAuthCall) {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(USER_KEY);
      }
    }

    return Promise.reject(new Error(message));
  }
);

export default api;
