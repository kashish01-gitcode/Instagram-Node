const mongoose = require('mongoose');

/**
 * Follow Model - Alternative approach using separate collection
 * This is useful for tracking follow relationships with timestamps
 * and better scalability for users with many followers
 */
const followSchema = new mongoose.Schema(
  {
    followerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Follower ID is required'],
      index: true,
    },
    followingId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Following ID is required'],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index to ensure a user can only follow another user once
followSchema.index({ followerId: 1, followingId: 1 }, { unique: true });

// Prevent self-following
followSchema.pre('save', function (next) {
  if (this.followerId.equals(this.followingId)) {
    next(new Error('Cannot follow yourself'));
  } else {
    next();
  }
});

const Follow = mongoose.model('Follow', followSchema);

module.exports = Follow;

