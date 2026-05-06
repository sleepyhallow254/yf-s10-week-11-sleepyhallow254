const express = require('express');
const router = express.Router();

const { protect } = require('../middleware/auth');
const usersController = require('../controllers/usersController');

router.get('/me', protect, usersController.getMe);
router.put('/me', protect, usersController.updateMe);
router.get('/:id/posts', protect, usersController.getUserPosts);

module.exports = router;

