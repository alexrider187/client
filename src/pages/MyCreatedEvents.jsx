// src/pages/MyCreatedEvents.jsx
import { useEffect, useState } from 'react';
import api from '../services/api';
import EventCard from '../components/events/EventCard';
import { motion } from 'framer-motion';

const MyCreatedEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        // ✅ Match your backend: /mine/created
        const res = await api.get('/events/mine/created');
        setEvents(res.data);
      } catch (err) {
        console.error('Fetch my created events failed:', err);
        // Handle 403 or redirect if needed
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (isLoading) return <div className="text-center py-10">Loading...</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">My Created Events</h1>

      {events.length === 0 ? (
        <p className="text-center text-gray-500">You haven't created any events yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default MyCreatedEvents;