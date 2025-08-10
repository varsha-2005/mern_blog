import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useApp } from "../store/Context";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "../utils/Animation";
import CommentForm from "../components/CommentForm";
import CommentList from "../components/CommentList";
import { Blog } from "../types/types";

const BlogPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const {
    blogs,
    fetchBlogs,
    user,
    fetchComments,
    comments,
    deleteBlog,
  } = useApp();

  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Helper to get author's ID
  const getAuthorId = (author: any) => {
    if (!author) return null;
    return typeof author === "string" ? author : author._id || author.id;
  };

  // Check if logged-in user is the blog owner
  const isBlogOwner =
    user?._id && blog && getAuthorId(blog.author) === user._id;

  useEffect(() => {
    if (id) {
      const foundBlog = blogs.find((b) => b._id === id);
      if (foundBlog) {
        setBlog(foundBlog);
        setIsLoading(false);
      } else {
        fetchBlogs().then(() => {
          const found = blogs.find((b) => b._id === id);
          setBlog(found || null);
          setIsLoading(false);
        });
      }
      fetchComments(id);
    }
  }, [id, blogs]);

  const handleDelete = async () => {
    if (blog && window.confirm("Are you sure you want to delete this blog?")) {
      await deleteBlog(blog._id);
      navigate("/");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Blog not found
        </h2>
        <Link to="/" className="text-indigo-600 hover:text-indigo-800">
          Back to home
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-8">
      <div className="max-w-4xl mx-auto">
        <motion.div variants={stagger} initial="initial" animate="animate">
          <motion.div variants={fadeInUp} className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mr-4">
                  <span className="text-indigo-600 font-semibold text-xl">
                    {blog.author?.name?.charAt(0).toUpperCase() || "U"}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-800">
                    {blog.author?.name || "Unknown"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {new Date(blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {isBlogOwner && (
                <div className="flex space-x-2">
                  <Link
                    to={`/edit-blog/${blog._id}`}
                    className="px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={handleDelete}
                    className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {blog.title}
            </h1>

            <div className="my-4 w-full h flex items-center justify-center h-[500px]">
              <img
                src={blog.image}
                alt="Blog"
                className="mt-2  rounded shadow w-full h-full object-fill"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />  
              
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {blog.tags?.map((tag, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-medium rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="prose max-w-none text-gray-700 mb-8">
              {blog.content.split("\n").map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-xl shadow-md p-6 mb-8"
          >
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Comments ({comments.length})
            </h2>

            {user ? (
              <CommentForm blogId={blog._id} />
            ) : (
              <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                <p className="text-gray-600 mb-2">
                  Please{" "}
                  <Link to="/login" className="text-indigo-600 hover:underline">
                    login
                  </Link>{" "}
                  to leave a comment.
                </p>
              </div>
            )}

            <CommentList comments={comments} blogId={blog._id} />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default BlogPage;
