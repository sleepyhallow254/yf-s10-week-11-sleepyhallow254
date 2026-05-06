const User = require('../models/User');
const Post = require('../models/Post');

const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    next(error);
  }
};

const updateMe = async (req, res, next) => {
  try {
    const { username, email } = req.body;

    const user = await User.findById(req.user.id);
    user.username = username ?? user.username;
    user.email = email ?? user.email;

    await user.save({ runValidators: true });

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      role: user.role,
    });
  } catch (error) {
    next(error);
  }
};

const getUserPosts = async (req, res, next) => {
  try {
    const { id } = req.params;
    const posts = await Post.find({ author: id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

module.exports = { getMe, updateMe, getUserPosts };

