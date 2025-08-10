const Comment = require("../models/comment");
const Blog = require("../models/blog");

// CREATE comment
const createComment = async (req, res) => {
  try {
    const { content, star } = req.body;
    const blogId = req.params.blogId;

    // Validate content
    if (!content || typeof content !== "string" || content.trim() === "") {
      return res.status(400).json({
        message: "Content is required and must be a non-empty string.",
      });
    }

    // Validate blogId
    if (!blogId) {
      return res.status(400).json({ message: "Blog ID is required." });
    }

    // Validate and parse star rating
    let parsedStar;
    if (star !== undefined) {
      parsedStar = parseInt(star);
      if (isNaN(parsedStar)) {
        return res
          .status(400)
          .json({ message: "Star rating must be a number." });
      }
      if (parsedStar < 1 || parsedStar > 5) {
        return res
          .status(400)
          .json({ message: "Star rating must be between 1 and 5." });
      }
    }

    // Check if blog exists
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found." });
    }

    // Check authentication
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized. Please log in." });
    }

    // Create and save the comment
    const comment = new Comment({
      content: content.trim(),
      star: parsedStar, // Will be undefined if not passed
      author: req.user,
      blog: blogId,
    });

    await comment.save();
    await comment.populate("author", "name email");

    res.status(201).json(comment);
  } catch (err) {
    console.error("createComment error:", err);
    res
      .status(500)
      .json({ message: "An error occurred while adding the comment." });
  }
};

// GET all comments for a blog
const getCommentsByBlog = async (req, res) => {
  try {
    const blogId = req.params.blogId;

    const comments = await Comment.find({ blog: blogId })
      .populate("author", "name email")
      .lean();

    res.status(200).json(comments);
  } catch (err) {
    res.status(500).json({ message: "Error fetching comments" });
  }
};

// UPDATE comment
const updateComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.author.toString() !== req.user) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this comment" });
    }

    // Update content
    if (req.body.content && typeof req.body.content === "string") {
      comment.content = req.body.content.trim();
    }

    // Update star rating
    if (req.body.star !== undefined) {
      const parsedStar = Number(req.body.star);
      if (!isNaN(parsedStar) && parsedStar >= 1 && parsedStar <= 5) {
        comment.star = parsedStar;
      } else {
        return res
          .status(400)
          .json({ message: "Star rating must be between 1 and 5." });
      }
    }

    await comment.save();
    await comment.populate("author", "name email");

    res.status(200).json(comment);
  } catch (err) {
    console.error("updateComment error:", err);
    res.status(500).json({ message: "Server error while updating comment" });
  }
};

// DELETE comment
const deleteComment = async (req, res) => {
  try {
    const comment = await Comment.findById(req.params.commentId);
    if (!comment) {
      return res.status(404).json({ message: "Comment not found" });
    }

    if (comment.author.toString() !== req.user) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this comment" });
    }

    await comment.deleteOne();
    res.status(200).json({ message: "Comment deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error while deleting comment" });
  }
};

module.exports = {
  createComment,
  getCommentsByBlog,
  updateComment,
  deleteComment,
};
