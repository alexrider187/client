// src/pages/MyRegisteredEvents.jsx
import { useEffect, useState } from 'react';
import api from '../services/api';
import EventCard from '../components/events/EventCard';
import { motion } from 'framer-motion';

const MyRegisteredEvents = () => {
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get('/events/mine/registered');
        setEvents(res.data);
      } catch (err) {
        console.error('Fetch registered events failed:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (isLoading) {
    return (
      <div className="text-center py-10">
        <div className="inline-block">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="mt-4 text-gray-600">Loading your registrations...</p>
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">My Registered Events</h1>

      {events.length === 0 ? (
        <p className="text-center text-gray-500">You haven't registered for any events yet.</p>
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

export default MyRegisteredEvents;