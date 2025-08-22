// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Pages
import Register from './pages/Register';
import Login from './pages/Login';
import Logout from './pages/Logout';
import Profile from './pages/Profile';
import EventsList from './pages/EventsList';
import CreateEvent from './pages/CreateEvent';
import EditEvent from './pages/EditEvents';
import EventDetail from './pages/EventsDetail';
import MyCreatedEvents from './pages/MyCreatedEvents';
import MyRegisteredEvents from './pages/MyRegisteredEvents';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* ✅ Navbar appears on ALL pages */}
        <Navbar />

        {/* Main content */}
        <main className="container mx-auto px-4 py-8 pt-16">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/logout" element={<Logout />} />

            {/* Default Redirect */}
            <Route path="/" element={<Navigate to="/events" replace />} />

            {/* Protected Routes */}
            <Route
              path="/events"
              element={
                <ProtectedRoute>
                  <EventsList />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/:id"
              element={
                <ProtectedRoute>
                  <EventDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/mine/registered"
              element={
                <ProtectedRoute requiredRole="student">
                  <MyRegisteredEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/create"
              element={
                <ProtectedRoute requiredRole="admin">
                  <CreateEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/mine/created"
              element={
                <ProtectedRoute requiredRole="admin">
                  <MyCreatedEvents />
                </ProtectedRoute>
              }
            />
            <Route
              path="/events/:id/edit"
              element={
                <ProtectedRoute requiredRole="admin">
                  <EditEvent />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;