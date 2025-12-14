const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');
const likeController = require('../controllers/like.controller');
const commentController = require('../controllers/comment.controller');
const { authenticate, optionalAuth } = require('../middleware/auth.middleware');
const { handleValidationErrors } = require('../middleware/validation.middleware');
const {
  createPostValidation,
  updatePostValidation,
  createCommentValidation,
  mongoIdValidation,
  paginationValidation,
} = require('../utils/validators');

/**
 * @route   POST /api/posts
 * @desc    Create a new post
 * @access  Private
 */
router.post(
  '/',
  authenticate,
  createPostValidation,
  handleValidationErrors,
  postController.createPost
);

/**
 * @route   GET /api/posts/feed
 * @desc    Get user's feed (posts from followed users)
 * @access  Private
 */
router.get(
  '/feed',
  authenticate,
  paginationValidation,
  handleValidationErrors,
  postController.getFeed
);

/**
 * @route   GET /api/posts/:id
 * @desc    Get a single post by ID
 * @access  Public
 */
router.get(
  '/:id',
  optionalAuth,
  mongoIdValidation('id'),
  handleValidationErrors,
  postController.getPostById
);

/**
 * @route   PUT /api/posts/:id
 * @desc    Update a post
 * @access  Private
 */
router.put(
  '/:id',
  authenticate,
  mongoIdValidation('id'),
  updatePostValidation,
  handleValidationErrors,
  postController.updatePost
);

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a post
 * @access  Private
 */
router.delete(
  '/:id',
  authenticate,
  mongoIdValidation('id'),
  handleValidationErrors,
  postController.deletePost
);

/**
 * @route   POST /api/posts/:postId/like
 * @desc    Like a post
 * @access  Private
 */
router.post(
  '/:postId/like',
  authenticate,
  mongoIdValidation('postId'),
  handleValidationErrors,
  likeController.likePost
);

/**
 * @route   DELETE /api/posts/:postId/like
 * @desc    Unlike a post
 * @access  Private
 */
router.delete(
  '/:postId/like',
  authenticate,
  mongoIdValidation('postId'),
  handleValidationErrors,
  likeController.unlikePost
);

/**
 * @route   GET /api/posts/:postId/likes
 * @desc    Get users who liked a post
 * @access  Public
 */
router.get(
  '/:postId/likes',
  mongoIdValidation('postId'),
  paginationValidation,
  handleValidationErrors,
  likeController.getPostLikes
);

/**
 * @route   POST /api/posts/:postId/comments
 * @desc    Add a comment to a post
 * @access  Private
 */
router.post(
  '/:postId/comments',
  authenticate,
  mongoIdValidation('postId'),
  createCommentValidation,
  handleValidationErrors,
  commentController.addComment
);

/**
 * @route   GET /api/posts/:postId/comments
 * @desc    Get all comments for a post
 * @access  Public
 */
router.get(
  '/:postId/comments',
  mongoIdValidation('postId'),
  paginationValidation,
  handleValidationErrors,
  commentController.getPostComments
);

module.exports = router;

