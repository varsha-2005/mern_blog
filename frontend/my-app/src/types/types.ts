// User type
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string; // Optional if your backend provides this
  updatedAt?: string; // Optional if your backend provides this
}

// Comment type
export interface Comment {
  _id: string;
  content: string;
  author: User | string; // Can be populated User or just the user ID
  blog: string; // Reference to Blog ID
  createdAt?: string;
  updatedAt?: string;
}

// Blog type
export interface Blog {
  _id: string;
  title: string;
  content: string;
  tags: string[];
  author: User | string; // Can be populated User or just the user ID
  comments?: Comment[]; // Optional array of comments
  createdAt?: string;
  updatedAt?: string;
}

// App Context type
export interface AppContextType {
  // State
  user: User | null;
  token: string | null;
  blogs: Blog[];
  comments: Comment[];
  isLoading: boolean;
  error: string | null;

  // Auth methods
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateProfile: (name: string, email: string) => Promise<void>;

  // Blog methods
  fetchBlogs: () => Promise<void>;
  createBlog: (
    title: string,
    content: string,
    tags: string[],
    image: string
  ) => Promise<void>;
  updateBlog: (
    id: string,
    title: string,
    content: string,
    tags: string[],
    image: string
  ) => Promise<void>;
  deleteBlog: (id: string) => Promise<void>;

  // Comment methods
  fetchComments: (blogId: string) => Promise<void>;
  addComment: (blogId: string, content: string) => Promise<Comment>;
  updateComment: (commentId: string, content: string) => Promise<void>;
  deleteComment: (commentId: string) => Promise<void>;
}

// API Response type (optional but useful)
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
