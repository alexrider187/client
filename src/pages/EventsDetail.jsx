import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import { motion } from 'framer-motion';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isOrganizer, setIsOrganizer] = useState(false);

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/events/${id}`);
        setEvent(res.data);
        setIsRegistered(res.data.attendees.some(a => a._id === user?._id));
        setIsOrganizer(res.data.organizer._id === user?._id || user?.role === 'admin');
      } catch (err) {
        if (err.response?.status === 404) {
          alert('Event not found');
        } else {
          alert('Failed to load event');
        }
        navigate('/events');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id, navigate, user]);

  const handleRegister = async () => {
    try {
      await api.post(`/events/${id}/register`);
      setIsRegistered(true);
      setEvent(prev => ({ ...prev, attendees: [...prev.attendees, { _id: user._id, name: user.name, email: user.email }] }));
      alert('Successfully registered for the event!');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this event?')) return;

    try {
      await api.delete(`/events/${id}`);
      alert('Event deleted');
      navigate('/events');
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleEdit = () => {
    navigate(`/events/${id}/edit`);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Spinner />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-6"
    >
      <Link to="/events" className="text-primary hover:underline mb-4 block">
        ← Back to Events
      </Link>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-3xl font-bold text-gray-800">{event.title}</h1>
          {isOrganizer && (
            <div className="space-x-2">
              <Button onClick={handleEdit} variant="secondary" size="sm">
                Edit
              </Button>
              <Button onClick={handleDelete} variant="secondary" size="sm" className="bg-red-500 hover:bg-red-600">
                Delete
              </Button>
            </div>
          )}
        </div>

        <p className="text-gray-700 leading-relaxed mb-6">{event.description}</p>

        <div className="space-y-3 text-gray-600">
          <div><strong>Date:</strong> {new Date(event.date).toLocaleString()}</div>
          <div><strong>Location:</strong> {event.location}</div>
          <div><strong>Organizer:</strong> {event.organizer?.name} ({event.organizer?.email})</div>
          <div><strong>Attendees:</strong> {event.attendees.length} people registered</div>
        </div>

        {!isOrganizer && !isRegistered && (
          <div className="mt-8">
            <Button onClick={handleRegister} className="w-full">
              Register for This Event
            </Button>
          </div>
        )}

        {isRegistered && (
          <div className="mt-8 p-4 bg-green-100 border border-green-300 rounded-lg text-green-800">
            ✅ You're registered for this event!
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default EventDetail;