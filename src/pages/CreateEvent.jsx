import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import EventForm from '../components/events/EventForm';
import { motion } from 'framer-motion';

const CreateEvent = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await api.post('/events', formData);
      alert(res.data.message);
      navigate(`/events/${res.data.event._id}`);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create event');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto p-6"
    >
      <h1 className="text-3xl font-bold text-primary mb-8">Create a New Event</h1>
      <EventForm
        formData={formData}
        onChange={handleChange}
        onSubmit={handleSubmit}
        buttonText="Create Event"
        isLoading={isLoading}
      />
    </motion.div>
  );
};

export default CreateEvent;