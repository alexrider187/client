import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';

const Logout = () => {
  const navigate = useNavigate();
  const [loggedOut, setLoggedOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setLoggedOut(true);

      // Auto-redirect after success message
      const redirect = setTimeout(() => {
        navigate('/login', { replace: true });
      }, 1000);

      return () => clearTimeout(redirect);
    }, 600);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 px-4"
    >
      <motion.div
        initial={{ y: 20, scale: 0.95 }}
        animate={{ y: 0, scale: 1 }}
        className="max-w-md w-full text-center p-8 bg-white rounded-2xl shadow-xl"
      >
        {!loggedOut ? (
          <div className="space-y-6">
            <div className="flex justify-center">
              <div className="h-12 w-12 border-4 border-gray-300 border-t-primary rounded-full animate-spin"></div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800">Signing out...</h2>
            <p className="text-gray-600">We're securing your account</p>

            {/* Optional: Show spinner inside button style for consistency */}
            <div className="flex justify-center mt-4">
              <Button isLoading disabled>
                Logging out
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-16 w-16 text-secondary mx-auto mb-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.165-2.052-.48-3.016z"
              />
            </svg>
            <h2 className="text-2xl font-semibold text-gray-800">You've been logged out</h2>
            <p className="text-gray-600">See you next time!</p>

            {/* Reuse Button component even for non-interactive state */}
            <div className="flex justify-center mt-4">
              <Button variant="secondary" disabled>
                Signed Out
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default Logout;