import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EventCard = ({ event }) => {
  const startDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <motion.div
      whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
      className="bg-white rounded-xl shadow-lg overflow-hidden transition"
    >
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800">{event.title}</h3>
        <p className="text-gray-600 mt-2 line-clamp-2">{event.description}</p>

        <div className="mt-4 space-y-1 text-sm text-gray-500">
          <div>📅 <time>{startDate}</time></div>
          <div>📍 {event.location}</div>
          <div>👤 by {event.organizer?.name || 'Unknown'}</div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm text-secondary font-medium">
            {event.attendees?.length || 0} attending
          </span>
          <Link
            to={`/events/${event._id}`}
            className="text-primary hover:underline font-medium"
          >
            View Details →
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;