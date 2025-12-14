const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const commentController = require('../controllers/comment.controller');
const { authenticate, optionalAuth } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');
const {
  usernameParamValidation,
  mongoIdValidation,
  paginationValidation,
} = require('../utils/validators');

/**
 * @route   GET /api/users/search
 * @desc    Search users by username or get all users
 * @access  Public (optionally authenticated to show follow status)
 */
router.get(
  '/search',
  optionalAuth,
  paginationValidation,
  handleValidationErrors,
  userController.searchUsers
);

/**
 * @route   GET /api/users/:username
 * @desc    Get user profile by username
 * @access  Public
 */
router.get(
  '/:username',
  usernameParamValidation,
  handleValidationErrors,
  userController.getUserProfile
);

/**
 * @route   GET /api/users/:username/posts
 * @desc    Get user's posts
 * @access  Public
 */
router.get(
  '/:username/posts',
  usernameParamValidation,
  paginationValidation,
  handleValidationErrors,
  userController.getUserPosts
);

/**
 * @route   POST /api/users/:userId/follow
 * @desc    Follow a user
 * @access  Private
 */
router.post(
  '/:userId/follow',
  authenticate,
  mongoIdValidation('userId'),
  handleValidationErrors,
  userController.followUser
);

/**
 * @route   DELETE /api/users/:userId/follow
 * @desc    Unfollow a user
 * @access  Private
 */
router.delete(
  '/:userId/follow',
  authenticate,
  mongoIdValidation('userId'),
  handleValidationErrors,
  userController.unfollowUser
);

/**
 * @route   GET /api/users/:userId/followers
 * @desc    Get user's followers
 * @access  Public
 */
router.get(
  '/:userId/followers',
  mongoIdValidation('userId'),
  paginationValidation,
  handleValidationErrors,
  userController.getUserFollowers
);

/**
 * @route   GET /api/users/:userId/following
 * @desc    Get user's following
 * @access  Public
 */
router.get(
  '/:userId/following',
  mongoIdValidation('userId'),
  paginationValidation,
  handleValidationErrors,
  userController.getUserFollowing
);

/**
 * @route   DELETE /api/comments/:commentId
 * @desc    Delete a comment
 * @access  Private
 */
router.delete(
  '/comments/:commentId',
  authenticate,
  mongoIdValidation('commentId'),
  handleValidationErrors,
  commentController.deleteComment
);

module.exports = router;

