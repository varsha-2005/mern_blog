const express = require('express');
const router = express.Router();
const {
  createComment,
  getCommentsByBlog,
  updateComment,
  deleteComment,
  // getAllBlogs,
} = require('../controller/commentController');

// You should have auth middleware to set req.user (e.g., from JWT)
const auth = require('../middleware/auth');

// POST /api/comments/:blogId
router.post('/:blogId', auth, createComment);

// GET /api/comments/:blogId
router.get('/:blogId', getCommentsByBlog);

// PUT /api/comments/update/:commentId
router.put('/update/:commentId', auth, updateComment);

// DELETE /api/comments/delete/:commentId
router.delete('/delete/:commentId', auth, deleteComment);

// router.get('/',auth,getAllBlogs);

module.exports = router;
