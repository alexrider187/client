// src/components/layout/Navbar.jsx
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const Navbar = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Load user from localStorage
  useEffect(() => {
    const loadUser = () => {
      const stored = localStorage.getItem('user');
      setUser(stored ? JSON.parse(stored) : null);
    };

    loadUser();
    window.addEventListener('storage', loadUser);
    return () => window.removeEventListener('storage', loadUser);
  }, []);

  const handleLogoutClick = () => {
    navigate('/logout');
  };

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/events" className="text-xl font-bold text-primary">
              EventHub
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {user ? (
              <>
                {/* Logged In: Show Event Links */}
                <Link to="/events" className="text-gray-700 hover:text-primary transition font-medium">
                  All Events
                </Link>

                {user.role === 'admin' && (
                  <Link to="/events/mine/created" className="text-gray-700 hover:text-primary transition font-medium">
                    My Created Events
                  </Link>
                )}

                <Link to="/events/mine/registered" className="text-gray-700 hover:text-primary transition font-medium">
                  My Registrations
                </Link>

                <Link to="/profile" className="text-gray-700 hover:text-primary transition font-medium">
                  Profile
                </Link>

                <button
                  onClick={handleLogoutClick}
                  className="text-sm font-medium text-white bg-primary hover:bg-primary-dark px-4 py-2 rounded-lg transition transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Not Logged In: Show Auth Links */}
                <Link to="/login" className="text-gray-700 hover:text-primary transition font-medium">
                  Login
                </Link>
                <Link to="/register" className="text-gray-700 hover:text-primary transition font-medium">
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 focus:outline-none"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          animate={isMenuOpen ? 'open' : 'closed'}
          variants={{
            open: { opacity: 1, height: 'auto', marginTop: '1rem' },
            closed: { opacity: 0, height: 0, overflow: 'hidden' },
          }}
          className="md:hidden mb-2"
        >
          <div className="bg-gray-50 rounded-lg p-3 shadow-inner space-y-1">
            {user ? (
              <>
                <Link
                  to="/events"
                  className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  All Events
                </Link>

                {user.role === 'admin' && (
                  <Link
                    to="/events/mine/created"
                    className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    My Created Events
                  </Link>
                )}

                <Link
                  to="/events/mine/registered"
                  className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  My Registrations
                </Link>

                <Link
                  to="/profile"
                  className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Profile
                </Link>

                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleLogoutClick();
                  }}
                  className="w-full text-left py-2 px-4 rounded hover:bg-red-100 text-red-600 font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="block py-2 px-4 rounded hover:bg-gray-200 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </nav>
  );
};

export default Navbar;