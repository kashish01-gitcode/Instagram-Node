const postService = require('../services/post.service');
const { sendSuccess, sendError, sendPaginatedResponse } = require('../utils/response.util');
const { STATUS_CODES, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../config/constants');

/**
 * @route   POST /api/posts/:postId/like
 * @desc    Like a post
 * @access  Private
 */
const likePost = async (req, res, next) => {
  try {
    const result = await postService.likePost(req.params.postId, req.user.userId);

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.LIKED,
      result
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    if (error.message.includes('already liked')) {
      return sendError(res, STATUS_CODES.BAD_REQUEST, error.message);
    }
    next(error);
  }
};

/**
 * @route   DELETE /api/posts/:postId/like
 * @desc    Unlike a post
 * @access  Private
 */
const unlikePost = async (req, res, next) => {
  try {
    const result = await postService.unlikePost(req.params.postId, req.user.userId);

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.UNLIKED,
      result
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    if (error.message.includes('not liked')) {
      return sendError(res, STATUS_CODES.BAD_REQUEST, error.message);
    }
    next(error);
  }
};

/**
 * @route   GET /api/posts/:postId/likes
 * @desc    Get users who liked a post
 * @access  Public
 */
const getPostLikes = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const result = await postService.getPostLikes(req.params.postId, page, limit);

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Likes retrieved successfully',
      result.users,
      result.pagination
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    next(error);
  }
};

module.exports = {
  likePost,
  unlikePost,
  getPostLikes,
};

