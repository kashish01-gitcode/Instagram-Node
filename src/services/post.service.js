const Post = require('../models/Post.model');
const User = require('../models/User.model');

/**
 * Create a new post
 */
const createPost = async (userId, postData) => {
  const { imageUrl, caption } = postData;

  // Create post
  const post = await Post.create({
    userId,
    imageUrl,
    caption: caption || '',
  });

  // Increment user's posts count
  await User.findByIdAndUpdate(userId, {
    $inc: { postsCount: 1 },
  });

  // Populate user details
  await post.populate('userId', 'username profilePicture');

  return post;
};

/**
 * Get a single post by ID
 */
const getPostById = async (postId) => {
  const post = await Post.findById(postId)
    .populate('userId', 'username profilePicture')
    .lean();

  if (!post) {
    throw new Error('Post not found');
  }

  return post;
};

/**
 * Update a post
 */
const updatePost = async (postId, userId, updateData) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Check if user owns the post
  if (post.userId.toString() !== userId.toString()) {
    throw new Error('Unauthorized to update this post');
  }

  // Update post
  const updatedPost = await Post.findByIdAndUpdate(
    postId,
    { caption: updateData.caption },
    { new: true, runValidators: true }
  ).populate('userId', 'username profilePicture');

  return updatedPost;
};

/**
 * Delete a post
 */
const deletePost = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Check if user owns the post
  if (post.userId.toString() !== userId.toString()) {
    throw new Error('Unauthorized to delete this post');
  }

  // Delete post
  await Post.findByIdAndDelete(postId);

  // Decrement user's posts count
  await User.findByIdAndUpdate(userId, {
    $inc: { postsCount: -1 },
  });

  return { message: 'Post deleted successfully' };
};

/**
 * Get user's posts
 */
const getUserPosts = async (username, page = 1, limit = 10) => {
  // Find user by username
  const user = await User.findOne({ username });

  if (!user) {
    throw new Error('User not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;

  // Get posts
  const posts = await Post.find({ userId: user._id })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit)
    .populate('userId', 'username profilePicture')
    .lean();

  // Get total count
  const total = await Post.countDocuments({ userId: user._id });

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
 * Like a post
 */
const likePost = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Check if already liked
  if (post.likes.includes(userId)) {
    throw new Error('Post already liked');
  }

  // Add like
  post.likes.push(userId);
  post.likesCount += 1;
  await post.save();

  return { message: 'Post liked successfully', likesCount: post.likesCount };
};

/**
 * Unlike a post
 */
const unlikePost = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Check if not liked
  if (!post.likes.includes(userId)) {
    throw new Error('Post not liked yet');
  }

  // Remove like
  post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
  post.likesCount -= 1;
  await post.save();

  return { message: 'Post unliked successfully', likesCount: post.likesCount };
};

/**
 * Get users who liked a post
 */
const getPostLikes = async (postId, page = 1, limit = 20) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;
  const likeIds = post.likes.slice(skip, skip + limit);

  // Get user details
  const users = await User.find({ _id: { $in: likeIds } })
    .select('username profilePicture')
    .lean();

  return {
    users,
    pagination: {
      page,
      limit,
      total: post.likes.length,
      pages: Math.ceil(post.likes.length / limit),
      hasNext: page * limit < post.likes.length,
      hasPrev: page > 1,
    },
  };
};

module.exports = {
  createPost,
  getPostById,
  updatePost,
  deletePost,
  getUserPosts,
  likePost,
  unlikePost,
  getPostLikes,
};

