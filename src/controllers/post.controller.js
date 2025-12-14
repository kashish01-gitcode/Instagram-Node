const postService = require('../services/post.service');
const feedService = require('../services/feed.service');
const { sendSuccess, sendError, sendPaginatedResponse } = require('../utils/response.util');
const { STATUS_CODES, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../config/constants');

/**
 * @route   POST /api/posts
 * @desc    Create a new post
 * @access  Private
 */
const createPost = async (req, res, next) => {
  try {
    const post = await postService.createPost(req.user.userId, req.body);

    return sendSuccess(
      res,
      STATUS_CODES.CREATED,
      SUCCESS_MESSAGES.POST_CREATED,
      post
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/feed
 * @desc    Get user's feed (posts from followed users)
 * @access  Private
 */
const getFeed = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await feedService.getFeed(req.user.userId, page, limit);

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Feed retrieved successfully',
      result.posts,
      result.pagination
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/posts/:id
 * @desc    Get a single post by ID
 * @access  Public
 */
const getPostById = async (req, res, next) => {
  try {
    const post = await postService.getPostById(req.params.id);

    return sendSuccess(res, STATUS_CODES.OK, 'Post retrieved successfully', post);
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   PUT /api/posts/:id
 * @desc    Update a post
 * @access  Private
 */
const updatePost = async (req, res, next) => {
  try {
    const post = await postService.updatePost(
      req.params.id,
      req.user.userId,
      req.body
    );

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.POST_UPDATED,
      post
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    if (error.message.includes('Unauthorized')) {
      return sendError(res, STATUS_CODES.FORBIDDEN, error.message);
    }
    next(error);
  }
};

/**
 * @route   DELETE /api/posts/:id
 * @desc    Delete a post
 * @access  Private
 */
const deletePost = async (req, res, next) => {
  try {
    await postService.deletePost(req.params.id, req.user.userId);

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.POST_DELETED
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    if (error.message.includes('Unauthorized')) {
      return sendError(res, STATUS_CODES.FORBIDDEN, error.message);
    }
    next(error);
  }
};

module.exports = {
  createPost,
  getFeed,
  getPostById,
  updatePost,
  deletePost,
};

