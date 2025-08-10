import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useApp } from "../store/Context";
import { motion } from "framer-motion";
import { fadeInUp } from "../utils/Animation";

const extractAuthorId = (author: any) => {
  if (!author) return null;
  if (typeof author === "string") return author;
  return author._id || author.id || null;
};

const CreateBlogPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { blogs, createBlog, updateBlog, user } = useApp();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [tags, setTags] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Load blog for edit and enforce ownership
  useEffect(() => {
    const load = async () => {
      if (id) {
        // If blogs not yet loaded, fetch them (assuming fetchBlogs is called elsewhere globally)
        const blog = blogs.find((b) => b._id === id);
        if (!blog) {
          // not found
          navigate("/", { replace: true });
          return;
        }
        const authorId = extractAuthorId(blog.author);
        if (!user || user._id !== authorId) {
          // not owner
          navigate("/", { replace: true });
          return;
        }
        setTitle(blog.title);
        setContent(blog.content);
        setTags(blog.tags?.join(", ") || "");
      }
    };
    load();
  }, [id, blogs, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const tagsArray = tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

      if (id) {
        await updateBlog(id, title, content, tagsArray, image);
        navigate(`/blogs/${id}`);
      } else {
        await createBlog(title, content, tagsArray, image);
        navigate("/");
      }
    } catch (err: any) {
      setError(
        err.response?.data?.message || err.message || "Something went wrong"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="py-8"
    >
      <div className="max-w-3xl mx-auto">
        <motion.div variants={fadeInUp}>
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {id ? "Edit Blog Post" : "Create New Blog Post"}
          </h1>

          {error && (
            <div className="mb-4 p-4 bg-red-100 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Title
              </label>
              <input
                type="text"
                id="title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Content
              </label>
              <textarea
                id="content"
                rows={10}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
            </div>
            <div>
              <label
              htmlFor="image"
              className="block text-sm font-medium text-gray-700 mb-1"
              >
              Image URL
              </label>
              <input
              type="text"
              id="image"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL here"
              />
              {image && (
              <img
                src={image}
                alt="Preview"
                className="mt-2 max-h-48 rounded shadow"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
              )}
            </div>

            <div>
              <label
                htmlFor="tags"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Tags (comma separated)
              </label>
              <input
                type="text"
                id="tags"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="e.g., technology, programming"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="px-6 py-2 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <span className="flex items-center">
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    {id ? "Updating..." : "Creating..."}
                  </span>
                ) : id ? (
                  "Update Post"
                ) : (
                  "Create Post"
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default CreateBlogPage;
