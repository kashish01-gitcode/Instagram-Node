const { validationResult } = require('express-validator');
const { sendError } = require('../utils/response.util');
const { STATUS_CODES, ERROR_MESSAGES } = require('../config/constants');

/**
 * Middleware to handle validation errors from express-validator
 */
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formattedErrors = errors.array().map((error) => ({
      field: error.path || error.param,
      message: error.msg,
    }));

    return sendError(
      res,
      STATUS_CODES.BAD_REQUEST,
      ERROR_MESSAGES.VALIDATION_ERROR,
      formattedErrors
    );
  }

  next();
};

module.exports = {
  handleValidationErrors,
};

