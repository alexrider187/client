import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import EventForm from '../components/events/EventForm';
import Spinner from '../components/ui/Spinner';
import Button from '../components/ui/Button';
import { motion } from 'framer-motion';

const EditEvent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const res = await api.get(`/events/${id}`);
        const event = res.data;

        // Check authorization
        if (event.organizer._id !== user._id && user.role !== 'admin') {
          alert('You are not authorized to edit this event');
          return navigate('/events');
        }

        // Format date for datetime-local input (YYYY-MM-DDTHH:MM)
        const formattedDate = new Date(event.date).toISOString().slice(0, 16);

        setFormData({
          title: event.title,
          description: event.description,
          date: formattedDate,
          location: event.location,
        });
      } catch (err) {
        console.error('Fetch event failed:', err);
        if (err.response?.status === 404) {
          setError('Event not found.');
        } else {
          setError('Failed to load event. Please try again.');
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (id) fetchEvent();
  }, [id, navigate, user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      await api.put(`/events/${id}`, formData);
      alert('✅ Event updated successfully!');
      navigate(`/events/${id}`);
    } catch (err) {
      const message = err.response?.data?.message || 'Update failed. Please try again.';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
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
      exit={{ opacity: 0, y: -10 }}
      className="max-w-3xl mx-auto p-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Edit Event</h1>
        <Button
          variant="secondary"
          onClick={() => navigate(-1)}
          className="px-4 py-2"
        >
          ← Back
        </Button>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-100 border-l-4 border-red-500 text-red-700 rounded">
          <p>{error}</p>
        </div>
      )}

      <div className="bg-white p-8 rounded-2xl shadow-lg border">
        <EventForm
          formData={formData}
          onChange={handleChange}
          onSubmit={handleSubmit}
          buttonText="Update Event"
          isLoading={isSubmitting}
        />
      </div>
    </motion.div>
  );
};

export default EditEvent;