const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/auth');
const commentsController = require('../controllers/commentsController');

router.get('/:postId/comments', commentsController.getComments);
router.post('/:postId/comments', protect, commentsController.createComment);
router.delete('/:postId/comments/:commentId', protect, commentsController.deleteComment);

module.exports = router;

