import { useState, useEffect } from 'react';
import api from '../services/api';
import { EventCard } from '../components/events/event-card';
import { LucideHeart, LucideCompass, Zap, Radio, Sparkles, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

const Bookmarks = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const { data } = await api.get('/bookmarks');
        setEvents(data);
      } catch (error) {
        toast.error('Failed to synchronize bookmarks spectrum');
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-6">
        <div className="mesh-overlay opacity-20" />
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary/60 animate-pulse">Syncing Saved Frequencies...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Mesh Atmosphere */}
      <div className="mesh-overlay opacity-30 fixed inset-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        <header className="space-y-6">
            <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 text-secondary"
            >
                 <Sparkles className="w-5 h-5 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Synchronized Spectrum</span>
            </motion.div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
                <div className="space-y-4">
                    <h1 className="text-6xl md:text-8xl font-black font-heading uppercase italic tracking-tighter leading-none">
                        Saved <br /> <span className="text-secondary italic">Resonances</span>
                    </h1>
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em] max-w-sm">
                        Absolute mapping of your chosen urban frequencies for future synchronization.
                    </p>
                </div>
                <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-[0.2em] text-white/20 border-l border-white/5 pl-8">
                     <Navigation className="w-4 h-4" />
                     <span>{events.length} Signals Locked</span>
                </div>
            </div>
        </header>

        {events.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-32 md:p-48 border-white/5 bg-card/40 backdrop-blur-3xl shadow-2xl text-center flex flex-col items-center justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-10 text-white/5">
                 <Radio className="w-32 h-32 animate-pulse" />
            </div>
            
            <div className="w-32 h-32 rounded-[2.5rem] bg-white/5 flex items-center justify-center text-white/10 mb-12 group-hover:scale-110 transition-transform duration-700">
              <LucideHeart size={64} className="group-hover:fill-primary group-hover:text-primary transition-all duration-500" />
            </div>
            <h3 className="text-4xl font-black font-heading uppercase italic tracking-tighter mb-6">Void in the Spectrum</h3>
            <p className="text-gray-500 max-w-sm mx-auto mb-12 leading-relaxed font-bold uppercase text-[11px] tracking-widest italic opacity-40">
              No frequencies have been locked to your ID yet. Establish a signal in the discovery stream to synchronize your experience.
            </p>
            <Link to="/discover">
                <button className="btn-elite group py-6 px-16 text-sm">
                    Initialize Discovery
                    <LucideCompass className="w-6 h-6 ml-4 inline-block transition-transform group-hover:rotate-45" />
                </button>
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence>
                {events.map((event, idx) => (
                    <motion.div 
                        key={event._id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                    >
                        <EventCard 
                            id={event._id}
                            title={event.title}
                            image={event.image}
                            category={event.category}
                            date={new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                            location={event.city}
                            price={event.price > 0 ? `₹${event.price}` : "Free Pulse"}
                            matchScore={95 - idx}
                        />
                    </motion.div>
                ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Global Absolute Footer Badge */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 text-white/5 italic">
           <Zap className="w-3 h-3" />
           <span className="text-[8px] font-black uppercase tracking-[0.4em]">Synchronized Spectrum v2.0 Absolute</span>
      </div>
    </div>
  );
};

export default Bookmarks;
