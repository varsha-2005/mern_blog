import { useEffect, useState } from "react";
import { useApp } from "../store/Context";
import { motion } from "framer-motion";
import { fadeInUp, stagger } from "../utils/Animation";

const UserProfilePage = () => {
  const { user, blogs, fetchBlogs, logout, updateProfile, isLoading } = useApp();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(name, currentPassword || undefined, newPassword || undefined);
    setCurrentPassword("");
    setNewPassword("");
  };

  const userBlogs = blogs.filter((blog) => blog.author?._id === user?._id);

  return (
    <div className="py-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="space-y-8"
        >
          {/* Profile Info */}
          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-xl shadow-md p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mr-6 text-2xl font-bold text-indigo-600">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-800">{user?.name}</h1>
                  <p className="text-gray-600">{user?.email}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
              >
                Logout
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 text-center mb-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-indigo-600">
                  {userBlogs.length}
                </p>
                <p className="text-gray-600">Blog Posts</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-indigo-600">
                  {userBlogs.reduce(
                    (acc, blog) => acc + (blog.comments?.length || 0),
                    0
                  )}
                </p>
                <p className="text-gray-600">Total Comments</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-2xl font-bold text-indigo-600">
                  {new Date(user?.createdAt || new Date()).toLocaleDateString()}
                </p>
                <p className="text-gray-600">Member Since</p>
              </div>
            </div>

            {/* Update Profile Form */}
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 text-gray-600 cursor-not-allowed"
                  value={email}
                  disabled
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  Current Password
                </label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password to update profile"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-1">
                  New Password (optional)
                </label>
                <input
                  type="password"
                  className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Leave blank to keep current password"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="px-6 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {isLoading ? "Updating..." : "Update Profile"}
              </button>
            </form>
          </motion.div>

          {/* Your Blogs */}
          <motion.div variants={fadeInUp}>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              Your Blog Posts
            </h2>

            {userBlogs.length === 0 ? (
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <p className="text-gray-600">You haven't written any blog posts yet.</p>
                <a
                  href="/create-blog"
                  className="mt-4 inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg transition-colors"
                >
                  Create Your First Blog
                </a>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6">
                {userBlogs.map((blog, index) => (
                  <motion.div
                    key={blog._id}
                    variants={fadeInUp}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                  >
                    <div className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-2">
                            {blog.title}
                          </h3>
                          <p className="text-gray-600 line-clamp-2 mb-4">
                            {blog.content}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <a
                            href={`/edit-blog/${blog._id}`}
                            className="px-3 py-1 bg-blue-100 text-blue-600 rounded-lg text-sm hover:bg-blue-200"
                          >
                            Edit
                          </a>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center text-sm text-gray-500">
                          {new Date(blog.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          {blog.comments?.length || 0} comments
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default UserProfilePage;
