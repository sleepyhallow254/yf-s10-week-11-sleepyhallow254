const Post = require('../models/Post');

// Get all posts
const getAllPosts = async (req, res, next) => {
  try {
    const { author, search, sort, page = 1, limit = 10 } = req.query;

    let query = {};
    if (author) query.author = new RegExp(author, 'i');
    if (search) query.$text = { $search: search };

    let sortOption = { createdAt: -1 };
    if (sort === 'oldest') sortOption = { createdAt: 1 };
    else if (sort === 'popular') sortOption = { likes: -1 };

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const posts = await Post.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(limitNum);

    const total = await Post.countDocuments(query);

    res.json({
      posts,
      pagination: {
        page: pageNum,
        limit: limitNum,
        total,
        pages: Math.ceil(total / limitNum),
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single post
const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid post ID' });
    }
    next(error);
  }
};

// Create post
const createPost = async (req, res, next) => {
  try {
    const { title, content, tags, published } = req.body;

    const post = new Post({
      title,
      content,
      tags,
      published,
      author: req.user?._id || req.body.author,
    });

    await post.save();
    await post.populate('author', 'username email');

    res.status(201).json(post);
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ errors: messages });
    }
    next(error);
  }
};

// Update post
const updatePost = async (req, res, next) => {
  try {
    const { title, content, tags, published } = req.body;

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only edit your own posts' });
    }

    if (typeof title !== 'undefined') post.title = title;
    if (typeof content !== 'undefined') post.content = content;
    if (typeof tags !== 'undefined') post.tags = tags;
    if (typeof published !== 'undefined') post.published = published;

    await post.save({ runValidators: true });

    res.json(post);
  } catch (error) {
    next(error);
  }
};

// Delete post
const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    if (post.author.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ error: 'You can only delete your own posts' });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Force delete (admin)
const forceDelete = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

// Like post
const likePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });

    await post.like();
    res.json(post);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
  forceDelete,
  likePost,
};

