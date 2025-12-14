const authService = require('../services/auth.service');
const { sendSuccess, sendError } = require('../utils/response.util');
const { STATUS_CODES, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../config/constants');

/**
 * @route   POST /api/auth/signup
 * @desc    Register a new user
 * @access  Public
 */
const signup = async (req, res, next) => {
  try {
    const result = await authService.signup(req.body);

    return sendSuccess(
      res,
      STATUS_CODES.CREATED,
      SUCCESS_MESSAGES.USER_CREATED,
      result
    );
  } catch (error) {
    if (error.message.includes('already')) {
      return sendError(res, STATUS_CODES.CONFLICT, error.message);
    }
    next(error);
  }
};

/**
 * @route   POST /api/auth/login
 * @desc    Login user
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login(email, password);

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.LOGIN_SUCCESS,
      result
    );
  } catch (error) {
    if (error.message.includes('Invalid')) {
      return sendError(res, STATUS_CODES.UNAUTHORIZED, ERROR_MESSAGES.INVALID_CREDENTIALS);
    }
    next(error);
  }
};

/**
 * @route   GET /api/auth/me
 * @desc    Get current user profile
 * @access  Private
 */
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getCurrentUser(req.user.userId);

    return sendSuccess(res, STATUS_CODES.OK, 'User profile retrieved', user);
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   POST /api/auth/logout
 * @desc    Logout user (client-side token removal)
 * @access  Private
 */
const logout = async (req, res) => {
  // Since we're using JWT, logout is handled on the client side
  // This endpoint is optional and can be used for logging or token blacklisting
  return sendSuccess(res, STATUS_CODES.OK, 'Logged out successfully');
};

module.exports = {
  signup,
  login,
  getMe,
  logout,
};

