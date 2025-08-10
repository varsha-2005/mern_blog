import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./store/Context";
import HomePage from "./pages/Home";
import BlogPage from "./pages/BlogPage";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import CreateBlogPage from "./pages/Create";
import UserProfilePage from "./pages/User";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";
import { AnimatePresence } from "framer-motion";

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
          <Navbar />
          <AnimatePresence mode="wait">
            <main className="flex-grow container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/blogs/:id" element={<BlogPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                  <Route
                    path="/create-blog"
                    element={
                      <ProtectedRoute>
                        <CreateBlogPage />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/edit-blog/:id"
                    element={
                      <ProtectedRoute>
                        <CreateBlogPage />
                      </ProtectedRoute>
                    }
                  />

                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <UserProfilePage />
                      </ProtectedRoute>
                    }
                  />
              </Routes>
            </main>
          </AnimatePresence>
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
