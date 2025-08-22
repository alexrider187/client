import { motion } from 'framer-motion';
import { ArrowRight, LogIn, UserPlus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Background hero image */}
      <div className="absolute inset-0">
        <img 
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80" 
          alt="Event background" 
          className="h-full w-full object-cover" 
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      {/* Hero content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold md:text-6xl"
        >
          Manage Events with Ease
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 max-w-xl text-lg text-gray-200"
        >
          Plan, organize, and track your events effortlessly with our all-in-one event management app.
        </motion.p>

        {/* CTA buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Link 
            to="/register"
            className="flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white shadow hover:bg-indigo-700"
          >
            <UserPlus className="h-5 w-5" /> Get Started
          </Link>
          <Link 
            to="/login"
            className="flex items-center justify-center gap-2 rounded-lg border border-white/80 bg-white/20 px-6 py-3 font-medium text-white backdrop-blur hover:bg-white/30"
          >
            <LogIn className="h-5 w-5" /> Login
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
