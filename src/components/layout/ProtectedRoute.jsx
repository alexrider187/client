import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, requiredRole = null }) => {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const token = localStorage.getItem('token');

  // Not logged in
  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role check
  if (requiredRole && user.role !== requiredRole) {
    // Show alert only once
    if (!window.location.pathname.startsWith('/events')) {
      alert('You do not have permission to access this page.');
    }
    return <Navigate to="/events" replace />;
  }

  return children;
};

export default ProtectedRoute;