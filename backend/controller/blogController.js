const Blog = require("../models/blog");

const createBlog = async (req, res) => {
  try {
    const { title, content, tags, image } = req.body;

    const newBlog = new Blog({
      title,
      content,
      tags,
      image,
      author: req.user,
    });
    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (err) {
    res.status(500).json({ message: "Server error while creating blog" });
  }
};

const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "name email");
    res.status(200).json(blogs);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching blogs" });
  }
};

const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id).populate(
      "author",
      "name email"
    );
    if (!blog) return res.status(404).json({ message: "Blog not found" });
    res.status(200).json(blog);
  } catch (err) {
    res.status(500).json({ message: "Server error while fetching blog" });
  }
};

// in controllers/blogController.js

// Update blog
const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this blog" });
    }

    const { title, content, tags, image } = req.body;
    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.tags = tags || blog.tags;
    blog.image = image || blog.image;
    await blog.save();
    res.status(200).json(blog);
  } catch (err) {
    res.status(500).json({ message: "Server error while updating blog" });
  }
};

// Delete blog (same check)
const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    if (blog.author.toString() !== req.user) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this blog" });
    }

    await blog.deleteOne();
    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (err) {
    console.log("Error while deleting blog:", err);
    res.status(500).json({ message: "Server error while deleting blog" });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};
