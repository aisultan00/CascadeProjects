// server/middlewares/error.middleware.js

const logger = require('../utils/logger');

/**
 * Centralized error handling middleware.
 * Formats errors into a standard JSON response and logs them.
 */
const errorMiddleware = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  // Log error with metadata
  logger.error(message, {
    statusCode,
    method: req.method,
    path: req.path,
    ip: req.ip,
    userId: req.user?.id,
    stack: err.stack,
  });

  res.status(statusCode).json({
    success: false,
    message: message,
    data: null,
  });
};

module.exports = errorMiddleware;
