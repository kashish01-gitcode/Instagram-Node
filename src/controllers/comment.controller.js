const feedService = require('../services/feed.service');
const { sendSuccess, sendError, sendPaginatedResponse } = require('../utils/response.util');
const { STATUS_CODES, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../config/constants');

/**
 * @route   POST /api/posts/:postId/comments
 * @desc    Add a comment to a post
 * @access  Private
 */
const addComment = async (req, res, next) => {
  try {
    const { content } = req.body;
    const comment = await feedService.addComment(
      req.params.postId,
      req.user.userId,
      content
    );

    return sendSuccess(
      res,
      STATUS_CODES.CREATED,
      SUCCESS_MESSAGES.COMMENT_ADDED,
      comment
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   GET /api/posts/:postId/comments
 * @desc    Get all comments for a post
 * @access  Public
 */
const getPostComments = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const result = await feedService.getPostComments(
      req.params.postId,
      page,
      limit
    );

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Comments retrieved successfully',
      result.comments,
      result.pagination
    );
  } catch (error) {
    if (error.message === 'Post not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.POST_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   DELETE /api/comments/:commentId
 * @desc    Delete a comment
 * @access  Private
 */
const deleteComment = async (req, res, next) => {
  try {
    await feedService.deleteComment(req.params.commentId, req.user.userId);

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.COMMENT_DELETED
    );
  } catch (error) {
    if (error.message === 'Comment not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.COMMENT_NOT_FOUND);
    }
    if (error.message.includes('Unauthorized')) {
      return sendError(res, STATUS_CODES.FORBIDDEN, error.message);
    }
    next(error);
  }
};

module.exports = {
  addComment,
  getPostComments,
  deleteComment,
};

