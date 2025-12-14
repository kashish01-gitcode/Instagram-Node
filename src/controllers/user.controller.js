const userService = require('../services/user.service');
const postService = require('../services/post.service');
const { sendSuccess, sendError, sendPaginatedResponse } = require('../utils/response.util');
const { STATUS_CODES, SUCCESS_MESSAGES, ERROR_MESSAGES } = require('../config/constants');

/**
 * @route   GET /api/users/search
 * @desc    Search users by username or get all users
 * @access  Public (optionally authenticated)
 */
const searchUsers = async (req, res, next) => {
  try {
    const searchQuery = req.query.q || req.query.search || '';
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    // Get current user ID if authenticated
    const currentUserId = req.user ? req.user.userId : null;

    const result = await userService.searchUsers(searchQuery, page, limit, currentUserId);

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      searchQuery ? `Users matching "${searchQuery}"` : 'All users retrieved',
      result.users,
      result.pagination
    );
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/users/:username
 * @desc    Get user profile by username
 * @access  Public
 */
const getUserProfile = async (req, res, next) => {
  try {
    const user = await userService.getUserProfile(req.params.username);

    return sendSuccess(res, STATUS_CODES.OK, 'User profile retrieved', user);
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   GET /api/users/:username/posts
 * @desc    Get user's posts
 * @access  Public
 */
const getUserPosts = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;

    const result = await postService.getUserPosts(req.params.username, page, limit);

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Posts retrieved successfully',
      result.posts,
      result.pagination
    );
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   POST /api/users/:userId/follow
 * @desc    Follow a user
 * @access  Private
 */
const followUser = async (req, res, next) => {
  try {
    const result = await userService.followUser(
      req.user.userId,
      req.params.userId
    );

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.FOLLOWED,
      result
    );
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    if (error.message.includes('Cannot') || error.message.includes('Already')) {
      return sendError(res, STATUS_CODES.BAD_REQUEST, error.message);
    }
    next(error);
  }
};

/**
 * @route   DELETE /api/users/:userId/follow
 * @desc    Unfollow a user
 * @access  Private
 */
const unfollowUser = async (req, res, next) => {
  try {
    const result = await userService.unfollowUser(
      req.user.userId,
      req.params.userId
    );

    return sendSuccess(
      res,
      STATUS_CODES.OK,
      SUCCESS_MESSAGES.UNFOLLOWED,
      result
    );
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    if (error.message.includes('Cannot') || error.message.includes('Not following')) {
      return sendError(res, STATUS_CODES.BAD_REQUEST, error.message);
    }
    next(error);
  }
};

/**
 * @route   GET /api/users/:userId/followers
 * @desc    Get user's followers
 * @access  Public
 */
const getUserFollowers = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const result = await userService.getUserFollowers(
      req.params.userId,
      page,
      limit
    );

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Followers retrieved successfully',
      result.followers,
      result.pagination
    );
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    next(error);
  }
};

/**
 * @route   GET /api/users/:userId/following
 * @desc    Get user's following
 * @access  Public
 */
const getUserFollowing = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;

    const result = await userService.getUserFollowing(
      req.params.userId,
      page,
      limit
    );

    return sendPaginatedResponse(
      res,
      STATUS_CODES.OK,
      'Following retrieved successfully',
      result.following,
      result.pagination
    );
  } catch (error) {
    if (error.message === 'User not found') {
      return sendError(res, STATUS_CODES.NOT_FOUND, ERROR_MESSAGES.USER_NOT_FOUND);
    }
    next(error);
  }
};

module.exports = {
  searchUsers,
  getUserProfile,
  getUserPosts,
  followUser,
  unfollowUser,
  getUserFollowers,
  getUserFollowing,
};

