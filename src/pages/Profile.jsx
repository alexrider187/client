import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { motion } from 'framer-motion';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      setError('');

      try {
        const res = await api.get('/auth/profile');
        setUser(res.data);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          // Token invalid or missing
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login', { replace: true });
        } else {
          setError('Failed to load profile. Please try again.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login', { replace: true });
    } else {
      fetchProfile();
    }
  }, [navigate]);

  const handleLogout = () => {
    navigate('/logout');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-light">
        <div className="text-center">
          <Spinner />
          <p className="mt-4 text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-red-100 border-l-4 border-red-500 rounded shadow">
        <p className="text-red-700">{error}</p>
        <Button onClick={() => window.location.reload()} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4"
    >
      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden"
        >
          {/* Header */}
          <div className="bg-primary text-white p-6 text-center">
            <div className="w-20 h-20 mx-auto bg-white bg-opacity-30 rounded-full flex items-center justify-center mb-4">
              <span className="text-3xl font-bold">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>
            <h1 className="text-2xl font-semibold">{user?.name}</h1>
            <p className="opacity-90">{user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}</p>
          </div>

          {/* Body */}
          <div className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-500">Email</label>
              <p className="text-gray-800 mt-1">{user?.email}</p>
              <div className="h-0.5 w-10 bg-primary mt-2"></div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-500">Account ID</label>
              <p className="text-sm text-gray-600 mt-1 font-mono truncate">{user?._id}</p>
            </div>

            <div className="pt-4 border-t">
              <Button onClick={handleLogout} variant="secondary" className="w-full">
                Logout
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-6">
          ✨ Your profile is secure and up to date
        </p>
      </div>
    </motion.div>
  );
};

export default Profile;