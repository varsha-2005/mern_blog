// components/Navbar.tsx
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../store/Context';
import { motion } from 'framer-motion';
import { fadeInDown } from '../utils/Animation';

const Navbar = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <motion.nav
      initial="initial"
      animate="animate"
      variants={fadeInDown}
      className="bg-white shadow-sm"
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          BlogSphere
        </Link>

        <div className="flex items-center space-x-4">
          {user ? (
            <>

              <Link to='/' className="hidden md:inline-block px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors">
                Home
              </Link>

              <Link
                to="/create-blog"
                className="hidden md:inline-block px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors"
              >
                Create Blog
              </Link>
              <Link
                to="/profile"
                className="flex items-center space-x-2"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
                  <span className="text-indigo-600 font-medium">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="hidden md:inline text-gray-700">{user.name}</span>
              </Link>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;