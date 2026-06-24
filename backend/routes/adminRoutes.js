const express = require('express');
const { getUsers, blockUser, deleteUser, deleteBlogByAdmin } = require('../controllers/adminController');
const authMiddleware = require('../middleware/authMiddleware');
const roleMiddleware = require('../middleware/roleMiddleware');
const router = express.Router();

router.get('/users', authMiddleware, roleMiddleware, getUsers);
router.put('/block-user/:id', authMiddleware, roleMiddleware, blockUser);
router.delete('/delete-user/:id', authMiddleware, roleMiddleware, deleteUser);
router.delete('/delete-blog/:id', authMiddleware, roleMiddleware, deleteBlogByAdmin);

module.exports = router;
