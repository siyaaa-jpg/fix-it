// 404 handler for unknown routes.
export function notFound(req, res, next) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

// Central error handler. Any thrown error or next(err) lands here.
export function errorHandler(err, _req, res, _next) {
  const status = err.status || err.statusCode || 500;
  if (status >= 500) {
    console.error('💥 Server error:', err);
  }
  res.status(status).json({
    message: err.message || 'Something went wrong. Please try again.',
  });
}

// Wraps async route handlers so rejected promises reach the error handler.
export const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);
