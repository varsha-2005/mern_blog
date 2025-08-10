import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppContextType, User, Blog, Comment } from "../types/types";

const AppContext = createContext<AppContextType | undefined>(undefined);

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("token")
  );
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Attach token to axios & restore user
  useEffect(() => {
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
      localStorage.setItem("token", token);
      getCurrentUser();
    }
  }, [token]);

  // Always fetch blogs on mount and when token changes
  useEffect(() => {
    fetchBlogs();
  }, [token]);

  // ========== AUTH ==========
  const getCurrentUser = async () => {
    try {
      const { data } = await api.get("/users/auth/me");
      setUser(data);
    } catch {}
  };

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data } = await api.post("/users/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      toast.success("Login successful");
      return true; // ✅ success
    } catch (err: any) {
      const msg = err.response?.data?.message || "Login failed";
      setError(msg);
      toast.error(msg);
      return false; // ✅ failure
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const { data } = await api.post("/users/register", {
        name,
        email,
        password,
      });
      setToken(data.token);
      setUser(data.user);
      toast.success("Registration successful");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Registration failed";
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
    toast.info("Logged out");
  };

  const updateProfile = async (
    name: string,
    currentPassword?: string,
    newPassword?: string
  ) => {
    try {
      const { data } = await api.put("/users/update", {
        name,
        currentPassword,
        newPassword,
      });

      setUser((prev) => (prev ? { ...prev, name: data.name } : prev));

      toast.success("Profile updated successfully");
    } catch (err: any) {
      const msg = err.response?.data?.message || "Failed to update profile";
      toast.error(msg);
    }
  };

  // ========== BLOGS ==========
  const fetchBlogs = async () => {
    try {
      const { data } = await api.get("/blogs/");
      setBlogs(data);
    } catch {
      toast.error("Failed to load blogs");
    }
  };

  const createBlog = async (
    title: string,
    content: string,
    tags: string[],
    image: string
  ) => {
    try {
      await api.post("/blogs/", { title, content, tags, image });
      toast.success("Blog created");
      fetchBlogs();
    } catch {
      toast.error("Failed to create blog");
    }
  };

  const updateBlog = async (
    id: string,
    title: string,
    content: string,
    tags: string[],
    image: string
  ) => {
    try {
      await api.put(`/blogs/${id}`, { title, content, tags, image });
      toast.success("Blog updated");
      fetchBlogs();
    } catch {
      toast.error("Failed to update blog");
    }
  };

  const deleteBlog = async (id: string) => {
    try {
      await api.delete(`/blogs/${id}`);
      toast.success("Blog deleted");
      await fetchBlogs();
    } catch {
      toast.error("Failed to delete blog");
    }
  };

  // ========== COMMENTS ==========
  const fetchComments = async (blogId: string) => {
    try {
      const { data } = await api.get(`/comments/${blogId}`);
      setComments(data);
      return data;
    } catch {
      toast.error("Failed to fetch comments");
      return [];
    }
  };

  // ✅ FIXED FUNCTION SIGNATURE
  const addComment = async (blogId: string, content: string, star: number) => {
    try {
      const { data } = await api.post(`/comments/${blogId}`, { content, star });
      toast.success("Comment added");
      await fetchComments(blogId);
      console.log(data);
      return data;
    } catch (err: any) {
      const msg = err.response?.data?.message || "Failed to add comment";
      toast.error(msg);
      throw err;
    }
  };

  const updateComment = async (
    commentId: string,
    content: string,
    star: number,
    blogId?: string
  ) => {
    try {
      await api.put(`/comments/update/${commentId}`, { content, star });
      if (blogId) {
        await fetchComments(blogId);
      }
      toast.success("Comment updated");
    } catch {
      toast.error("Failed to update comment");
    }
  };

  const deleteComment = async (commentId: string, blogId: string) => {
    try {
      await api.delete(`/comments/delete/${commentId}`);
      toast.success("Comment deleted");
      await fetchComments(blogId); // Use the correct blogId here
    } catch {
      toast.error("Failed to delete comment");
    }
  };

  return (
    <AppContext.Provider
      value={{
        user,
        token,
        blogs,
        comments,
        login,
        register,
        logout,
        fetchBlogs,
        createBlog,
        updateBlog,
        deleteBlog,
        fetchComments,
        addComment,
        updateComment,
        deleteComment,
        isLoading,
        error,
        updateProfile,
      }}
    >
      {children}
      <ToastContainer position="top-right" autoClose={3000} />
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
