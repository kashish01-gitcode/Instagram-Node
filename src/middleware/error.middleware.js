const { sendError } = require('../utils/response.util');
const { STATUS_CODES, ERROR_MESSAGES } = require('../config/constants');

/**
 * Global error handler middleware
 * Catches all errors thrown in the application
 */
const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Mongoose validation error
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((error) => ({
      field: error.path,
      message: error.message,
    }));

    return sendError(
      res,
      STATUS_CODES.BAD_REQUEST,
      ERROR_MESSAGES.VALIDATION_ERROR,
      errors
    );
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0];
    const message = `${field.charAt(0).toUpperCase() + field.slice(1)} already exists`;

    return sendError(res, STATUS_CODES.CONFLICT, message);
  }

  // Mongoose cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    return sendError(
      res,
      STATUS_CODES.BAD_REQUEST,
      `Invalid ${err.path}: ${err.value}`
    );
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return sendError(
      res,
      STATUS_CODES.UNAUTHORIZED,
      ERROR_MESSAGES.INVALID_TOKEN
    );
  }

  if (err.name === 'TokenExpiredError') {
    return sendError(
      res,
      STATUS_CODES.UNAUTHORIZED,
      'Token has expired'
    );
  }

  // Default error
  const statusCode = err.statusCode || STATUS_CODES.INTERNAL_SERVER_ERROR;
  const message = err.message || ERROR_MESSAGES.SERVER_ERROR;

  return sendError(res, statusCode, message);
};

/**
 * Handle 404 - Not Found errors
 */
const notFoundHandler = (req, res) => {
  return sendError(
    res,
    STATUS_CODES.NOT_FOUND,
    `Route ${req.originalUrl} not found`
  );
};

module.exports = {
  errorHandler,
  notFoundHandler,
};

