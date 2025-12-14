const Post = require('../models/Post.model');
const User = require('../models/User.model');
const Comment = require('../models/Comment.model');

/**
 * Get user's feed (posts from followed users)
 */
const getFeed = async (userId, page = 1, limit = 10) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;

  // Get posts from followed users (and optionally user's own posts)
  const followingIds = [...user.following, userId]; // Include user's own posts

  const posts = await Post.find({ userId: { $in: followingIds } })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('userId', 'username profilePicture')
    .lean();

  // Get total count
  const total = await Post.countDocuments({ userId: { $in: followingIds } });

  return {
    posts,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  };
};

/**
 * Add a comment to a post
 */
const addComment = async (postId, userId, content) => {
  // Check if post exists
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Create comment
  const comment = await Comment.create({
    postId,
    userId,
    content,
  });

  // Increment post's comments count
  post.commentsCount += 1;
  await post.save();

  // Populate user details
  await comment.populate('userId', 'username profilePicture');

  return comment;
};

/**
 * Get comments for a post
 */
const getPostComments = async (postId, page = 1, limit = 20) => {
  // Check if post exists
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;

  // Get comments
  const comments = await Comment.find({ postId })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('userId', 'username profilePicture')
    .lean();

  // Get total count
  const total = await Comment.countDocuments({ postId });

  return {
    comments,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit),
      hasNext: page * limit < total,
      hasPrev: page > 1,
    },
  };
};

/**
 * Delete a comment
 */
const deleteComment = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  // Check if user owns the comment
  if (comment.userId.toString() !== userId.toString()) {
    throw new Error('Unauthorized to delete this comment');
  }

  // Delete comment
  await Comment.findByIdAndDelete(commentId);

  // Decrement post's comments count
  await Post.findByIdAndUpdate(comment.postId, {
    $inc: { commentsCount: -1 },
  });

  return { message: 'Comment deleted successfully' };
};

module.exports = {
  getFeed,
  addComment,
  getPostComments,
  deleteComment,
};

