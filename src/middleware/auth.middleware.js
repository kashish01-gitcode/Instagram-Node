const { verifyToken } = require('../utils/jwt.util');
const { sendError } = require('../utils/response.util');
const { STATUS_CODES, ERROR_MESSAGES } = require('../config/constants');
const User = require('../models/User.model');

/**
 * Authenticate user by verifying JWT token
 */
const authenticate = async (req, res, next) => {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return sendError(
        res,
        STATUS_CODES.UNAUTHORIZED,
        ERROR_MESSAGES.UNAUTHORIZED
      );
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (error) {
      return sendError(
        res,
        STATUS_CODES.UNAUTHORIZED,
        ERROR_MESSAGES.INVALID_TOKEN
      );
    }

    // Find user
    const user = await User.findById(decoded.userId);

    if (!user) {
      return sendError(
        res,
        STATUS_CODES.UNAUTHORIZED,
        ERROR_MESSAGES.USER_NOT_FOUND
      );
    }

    // Attach user to request object
    req.user = {
      userId: user._id,
      username: user.username,
      email: user.email,
    };

    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return sendError(
      res,
      STATUS_CODES.INTERNAL_SERVER_ERROR,
      ERROR_MESSAGES.SERVER_ERROR
    );
  }
};

/**
 * Optional authentication - doesn't fail if no token
 * Useful for endpoints that work with or without authentication
 */
const optionalAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];

      try {
        const decoded = verifyToken(token);
        const user = await User.findById(decoded.userId);

        if (user) {
          req.user = {
            userId: user._id,
            username: user.username,
            email: user.email,
          };
        }
      } catch (error) {
        // Token invalid, but we continue anyway
        console.log('Optional auth: Invalid token');
      }
    }

    next();
  } catch (error) {
    next();
  }
};

module.exports = {
  authenticate,
  optionalAuth,
};

