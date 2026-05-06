const express = require('express');
const router = express.Router();

const postsController = require('../controllers/postsController');
const { protect, restrictTo } = require('../middleware/auth');

router.get('/', postsController.getAllPosts);
router.get('/:id', postsController.getPostById);

router.post('/', protect, postsController.createPost);
router.put('/:id', protect, postsController.updatePost);
router.delete('/:id', protect, postsController.deletePost);

router.post('/:id/like', protect, postsController.likePost);

router.delete('/:id/force', protect, restrictTo('admin'), postsController.forceDelete);

module.exports = router;

