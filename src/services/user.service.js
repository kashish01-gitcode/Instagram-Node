const User = require('../models/User.model');

/**
 * Get user profile by username
 */
const getUserProfile = async (username) => {
  const user = await User.findOne({ username })
    .select('-password')
    .lean();

  if (!user) {
    throw new Error('User not found');
  }

  return {
    id: user._id,
    username: user.username,
    email: user.email,
    bio: user.bio,
    profilePicture: user.profilePicture,
    followersCount: user.followersCount,
    followingCount: user.followingCount,
    postsCount: user.postsCount,
  };
};

/**
 * Follow a user
 */
const followUser = async (currentUserId, targetUserId) => {
  // Prevent self-following
  if (currentUserId.toString() === targetUserId.toString()) {
    throw new Error('Cannot follow yourself');
  }

  const [currentUser, targetUser] = await Promise.all([
    User.findById(currentUserId),
    User.findById(targetUserId),
  ]);

  if (!targetUser) {
    throw new Error('User not found');
  }

  // Check if already following
  if (currentUser.following.includes(targetUserId)) {
    throw new Error('Already following this user');
  }

  // Add to following/followers arrays
  currentUser.following.push(targetUserId);
  currentUser.followingCount += 1;

  targetUser.followers.push(currentUserId);
  targetUser.followersCount += 1;

  await Promise.all([currentUser.save(), targetUser.save()]);

  return { message: 'User followed successfully' };
};

/**
 * Unfollow a user
 */
const unfollowUser = async (currentUserId, targetUserId) => {
  // Prevent self-unfollowing
  if (currentUserId.toString() === targetUserId.toString()) {
    throw new Error('Cannot unfollow yourself');
  }

  const [currentUser, targetUser] = await Promise.all([
    User.findById(currentUserId),
    User.findById(targetUserId),
  ]);

  if (!targetUser) {
    throw new Error('User not found');
  }

  // Check if not following
  if (!currentUser.following.includes(targetUserId)) {
    throw new Error('Not following this user');
  }

  // Remove from following/followers arrays
  currentUser.following = currentUser.following.filter(
    (id) => id.toString() !== targetUserId.toString()
  );
  currentUser.followingCount -= 1;

  targetUser.followers = targetUser.followers.filter(
    (id) => id.toString() !== currentUserId.toString()
  );
  targetUser.followersCount -= 1;

  await Promise.all([currentUser.save(), targetUser.save()]);

  return { message: 'User unfollowed successfully' };
};

/**
 * Get user's followers
 */
const getUserFollowers = async (userId, page = 1, limit = 20) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;
  const followerIds = user.followers.slice(skip, skip + limit);

  // Get follower details
  const followers = await User.find({ _id: { $in: followerIds } })
    .select('username profilePicture bio')
    .lean();

  return {
    followers,
    pagination: {
      page,
      limit,
      total: user.followers.length,
      pages: Math.ceil(user.followers.length / limit),
      hasNext: page * limit < user.followers.length,
      hasPrev: page > 1,
    },
  };
};

/**
 * Get user's following
 */
const getUserFollowing = async (userId, page = 1, limit = 20) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new Error('User not found');
  }

  // Calculate pagination
  const skip = (page - 1) * limit;
  const followingIds = user.following.slice(skip, skip + limit);

  // Get following details
  const following = await User.find({ _id: { $in: followingIds } })
    .select('username profilePicture bio')
    .lean();

  return {
    following,
    pagination: {
      page,
      limit,
      total: user.following.length,
      pages: Math.ceil(user.following.length / limit),
      hasNext: page * limit < user.following.length,
      hasPrev: page > 1,
    },
  };
};

/**
 * Search users by username or get all users
 */
const searchUsers = async (searchQuery = '', page = 1, limit = 20, currentUserId = null) => {
  // Calculate pagination
  const skip = (page - 1) * limit;

  // Build search filter
  const filter = {};
  if (searchQuery && searchQuery.trim() !== '') {
    filter.username = { $regex: searchQuery.trim(), $options: 'i' };
  }

  // Get users
  const users = await User.find(filter)
    .select('username profilePicture bio followersCount followingCount postsCount')
    .sort({ followersCount: -1, username: 1 }) // Sort by popularity
    .skip(skip)
    .limit(limit)
    .lean();

  // Get total count
  const total = await User.countDocuments(filter);

  // If current user is logged in, check which users they are following
  let currentUserFollowing = [];
  if (currentUserId) {
    const currentUser = await User.findById(currentUserId).select('following').lean();
    if (currentUser) {
      currentUserFollowing = currentUser.following.map(id => id.toString());
    }
  }

  // Add isFollowing field to each user
  const usersWithFollowStatus = users.map(user => ({
    ...user,
    isFollowing: currentUserId ? currentUserFollowing.includes(user._id.toString()) : false,
  }));

  return {
    users: usersWithFollowStatus,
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

module.exports = {
  getUserProfile,
  searchUsers,
  followUser,
  unfollowUser,
  getUserFollowers,
  getUserFollowing,
};

