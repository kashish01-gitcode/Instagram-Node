const { body, param, query } = require('express-validator');
const { VALIDATION, PAGINATION } = require('../config/constants');

/**
 * Validation schemas using express-validator
 */

// User validation schemas
const signupValidation = [
  body('username')
    .trim()
    .isLength({ min: VALIDATION.USERNAME.MIN_LENGTH, max: VALIDATION.USERNAME.MAX_LENGTH })
    .withMessage(`Username must be between ${VALIDATION.USERNAME.MIN_LENGTH} and ${VALIDATION.USERNAME.MAX_LENGTH} characters`)
    .matches(VALIDATION.USERNAME.PATTERN)
    .withMessage('Username can only contain letters, numbers, and underscores')
    .toLowerCase(),

  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail()
    .toLowerCase(),

  body('password')
    .isLength({ min: VALIDATION.PASSWORD.MIN_LENGTH })
    .withMessage(`Password must be at least ${VALIDATION.PASSWORD.MIN_LENGTH} characters`)
    .matches(VALIDATION.PASSWORD.PATTERN)
    .withMessage('Password must contain both letters and numbers'),

  body('bio')
    .optional()
    .trim()
    .isLength({ max: VALIDATION.BIO.MAX_LENGTH })
    .withMessage(`Bio cannot exceed ${VALIDATION.BIO.MAX_LENGTH} characters`),
];

const loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please provide a valid email address')
    .normalizeEmail()
    .toLowerCase(),

  body('password')
    .notEmpty()
    .withMessage('Password is required'),
];

// Post validation schemas
const createPostValidation = [
  body('imageUrl')
    .trim()
    .notEmpty()
    .withMessage('Image URL is required')
    .isURL()
    .withMessage('Please provide a valid URL'),

  body('caption')
    .optional()
    .trim()
    .isLength({ max: VALIDATION.CAPTION.MAX_LENGTH })
    .withMessage(`Caption cannot exceed ${VALIDATION.CAPTION.MAX_LENGTH} characters`),
];

const updatePostValidation = [
  body('caption')
    .optional()
    .trim()
    .isLength({ max: VALIDATION.CAPTION.MAX_LENGTH })
    .withMessage(`Caption cannot exceed ${VALIDATION.CAPTION.MAX_LENGTH} characters`),
];

// Comment validation schemas
const createCommentValidation = [
  body('content')
    .trim()
    .notEmpty()
    .withMessage('Comment content is required')
    .isLength({ min: VALIDATION.COMMENT.MIN_LENGTH, max: VALIDATION.COMMENT.MAX_LENGTH })
    .withMessage(`Comment must be between ${VALIDATION.COMMENT.MIN_LENGTH} and ${VALIDATION.COMMENT.MAX_LENGTH} characters`),
];

// Param validations
const mongoIdValidation = (field = 'id') => [
  param(field)
    .isMongoId()
    .withMessage('Invalid ID format'),
];

const usernameParamValidation = [
  param('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required')
    .isLength({ min: VALIDATION.USERNAME.MIN_LENGTH, max: VALIDATION.USERNAME.MAX_LENGTH })
    .withMessage(`Username must be between ${VALIDATION.USERNAME.MIN_LENGTH} and ${VALIDATION.USERNAME.MAX_LENGTH} characters`),
];

// Pagination validation
const paginationValidation = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer')
    .toInt(),

  query('limit')
    .optional()
    .isInt({ min: 1, max: PAGINATION.MAX_LIMIT })
    .withMessage(`Limit must be between 1 and ${PAGINATION.MAX_LIMIT}`)
    .toInt(),
];

module.exports = {
  signupValidation,
  loginValidation,
  createPostValidation,
  updatePostValidation,
  createCommentValidation,
  mongoIdValidation,
  usernameParamValidation,
  paginationValidation,
};

