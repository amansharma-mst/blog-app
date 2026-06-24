const express = require('express');
const {
  getAllBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  toggleLike,
  addComment,
  deleteComment,
} = require('../controllers/blogController');
const authMiddleware = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', getAllBlogs);
router.post('/create', authMiddleware, createBlog);
router.get('/:id', getBlogById);
router.put('/update/:id', authMiddleware, updateBlog);
router.delete('/delete/:id', authMiddleware, deleteBlog);
router.post('/:id/like', authMiddleware, toggleLike);
router.post('/:id/comment', authMiddleware, addComment);
router.delete('/:id/comment/:commentId', authMiddleware, deleteComment);

module.exports = router;
