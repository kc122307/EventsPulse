import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import { categoryColors } from '../utils/categoryColors';
import BookmarkButton from '../components/BookmarkButton';
import ReviewSection from '../components/ReviewSection';
import MapView from '../components/MapView';
import EventCard from '../components/EventCard';
import { 
  Calendar, Clock, MapPin, Tag, Users, Ticket, 
  Share2, ChevronRight, Info, Star, Navigation, 
  ArrowLeft, ExternalLink 
} from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import usePageTitle from '../hooks/usePageTitle';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [related, setRelated] = useState([]);
  
  usePageTitle(event ? event.title : 'Loading Event...');

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data);
        
        // Fetch related events
        const relatedRes = await api.get('/events', { 
          params: { category: data.category, limit: 3 } 
        });
        setRelated(relatedRes.data.events.filter(e => e._id !== id));
      } catch (error) {
        console.error('Fetch error:', error);
        toast.error('Event not found');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
    window.scrollTo(0, 0);
  }, [id]);

  const handleShare = async () => {
    navigator.clipboard.writeText(window.location.href);
    await api.post(`/events/${id}/share`).catch(() => null);
    toast.success('Link copied to clipboard!', {
      style: {
        background: '#111118',
        color: '#fff',
        border: '1px solid rgba(255,255,255,0.1)',
        backdropFilter: 'blur(10px)',
      }
    });
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-dark-950">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-accent-purple border-t-transparent rounded-full"
        />
      </div>
    );
  }

  if (!event) return (
    <div className="h-screen flex flex-col items-center justify-center bg-dark-950 text-white">
      <h2 className="text-2xl font-black mb-4">Event Not Found</h2>
      <Link to="/" className="btn-primary">Return Home</Link>
    </div>
  );

  const category = categoryColors[event.category] || categoryColors.Other;

  return (
    <div className="min-h-screen bg-dark-950">
      {/* Hero Section */}
      <div className="relative h-[65vh] md:h-[75vh] min-h-[500px] overflow-hidden">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src={event.image || '/placeholder-event.jpg'} 
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
        <div className="absolute inset-0 bg-dark-950/20" />
        
        {/* Navigation Overlays */}
        <div className="absolute top-8 left-8 right-8 flex justify-between items-center z-10">
          <Link to="/" className="p-3 glass-card rounded-2xl hover:scale-110 transition-transform group">
            <ArrowLeft size={20} className="text-white group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div className="flex gap-4">
            <button onClick={handleShare} className="p-3 glass-card rounded-2xl hover:scale-110 transition-transform">
              <Share2 size={20} className="text-white" />
            </button>
            <BookmarkButton eventId={event._id} className="p-3 glass-card rounded-2xl border-none shadow-none hover:scale-110 transition-transform" />
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-3 mb-8"
          >
            <span className={`category-pill glass-premium px-5 py-2 text-xs font-black uppercase tracking-widest flex items-center gap-2 ${category.tw}`}>
              <span className="text-lg">{category.icon}</span> {event.category}
            </span>
            {event.isOnline && (
              <span className="glass-premium bg-blue-500/10 text-blue-300 px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-blue-500/20">
                Online
              </span>
            )}
            {event.isFeatured && (
              <span className="glass-premium bg-accent-orange/10 text-accent-orange px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border-accent-orange/20">
                Featured
              </span>
            )}
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-5xl md:text-8xl font-black italic tracking-tighter text-white mb-8 leading-[0.9] font-display max-w-5xl"
          >
            {event.title}
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-8 text-gray-300"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass-premium flex items-center justify-center text-accent-purple">
                <Calendar size={18} />
              </div>
              <span className="text-sm font-bold">{format(new Date(event.date), 'EEEE, MMM do, yyyy')}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass-premium flex items-center justify-center text-accent-cyan">
                <MapPin size={18} />
              </div>
              <span className="text-sm font-bold">{event.city}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-16">
            {/* Metadata Highlights */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Start Time', value: event.time, icon: <Clock /> },
                { label: 'Entrance', value: event.price === 0 ? 'Free Entry' : `₹${event.price}`, icon: <Ticket /> },
                { label: 'Attendance', value: event.capacity === 0 ? 'Unlimited' : `${event.capacity} Max`, icon: <Users /> },
                { label: 'Category', value: event.category, icon: <Tag /> }
              ].map((item, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={i} 
                  className="glass-card p-6 border-white/5 active:scale-95 transition-transform"
                >
                  <div className="text-accent-purple mb-4">{item.icon}</div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">{item.label}</p>
                  <p className="text-sm font-bold text-white">{item.value}</p>
                </motion.div>
              ))}
            </div>

            {/* Content Tabs */}
            <div className="space-y-10">
              <div className="flex gap-10 border-b border-white/5 no-scrollbar overflow-x-auto">
                {[
                  { id: 'description', label: 'Overview', icon: <Info size={16} /> },
                  { id: 'map', label: 'Venue Location', icon: <MapPin size={16} /> },
                  { id: 'reviews', label: 'Community Feed', icon: <Star size={16} /> }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-5 text-[11px] font-black uppercase tracking-[0.2em] flex items-center gap-2 transition-all relative whitespace-nowrap ${
                      activeTab === tab.id ? 'text-accent-purple' : 'text-gray-500 hover:text-white'
                    }`}
                  >
                    {tab.icon} {tab.label}
                    {activeTab === tab.id && (
                      <motion.div 
                        layoutId="activeTabUnderline" 
                        className="absolute bottom-0 left-0 right-0 h-[3px] bg-accent-purple"
                      />
                    )}
                  </button>
                ))}
              </div>

              <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeTab === 'description' && (
                      <div className="space-y-10">
                        <div className="prose prose-invert max-w-none">
                          <p className="text-gray-400 leading-relaxed text-lg font-medium whitespace-pre-wrap">
                            {event.description}
                          </p>
                        </div>
                        {event.tags?.length > 0 && (
                          <div className="flex flex-wrap gap-3">
                            {event.tags.map(tag => (
                              <span key={tag} className="glass-card px-4 py-2 rounded-xl text-xs font-bold text-accent-purple border-accent-purple/10">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'map' && (
                      <div className="space-y-8">
                        <div className="h-[450px] rounded-[32px] overflow-hidden glass-card border-white/10 relative">
                          <MapView 
                            events={[event]} 
                            selectedEventId={event._id}
                          />
                          <div className="absolute bottom-6 left-6 right-6 p-5 glass-premium bg-dark-900/40 border-white/10 flex items-center justify-between z-[1000] rounded-2xl">
                            <div className="flex items-center gap-4">
                              <div className="w-12 h-12 rounded-xl bg-accent-purple flex items-center justify-center text-white">
                                <MapPin size={24} />
                              </div>
                              <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Interactive Viewer</p>
                                <p className="text-sm font-bold">{event.locationName || event.city}</p>
                              </div>
                            </div>
                            <a 
                              href={`https://www.google.com/maps/dir/?api=1&destination=${event.latitude},${event.longitude}`}
                              target="_blank"
                              rel="noreferrer"
                              className="bg-accent-purple hover:bg-accent-purple/80 p-4 rounded-xl transition-all hover:scale-105 active:scale-95"
                            >
                              <Navigation size={20} className="text-white" />
                            </a>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'reviews' && (
                      <ReviewSection eventId={event._id} />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Luxury Ticket Card */}
          <aside>
            <div className="sticky top-32 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-10 border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent overflow-hidden relative group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent-purple/10 blur-[60px] rounded-full group-hover:bg-accent-purple/20 transition-colors" />
                
                <div className="relative z-10 space-y-8">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-1">Standard Entry</p>
                      <h3 className="text-4xl font-black text-white italic tracking-tighter">
                        {event.price === 0 ? 'FREE' : `₹${event.price}`}
                      </h3>
                    </div>
                    <div className="flex flex-col items-end">
                      <p className="text-[9px] font-black uppercase tracking-widest text-accent-cyan mb-1">Status</p>
                      <span className="text-[11px] font-black uppercase tracking-widest text-white flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Available
                      </span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {event.externalLink ? (
                      <a 
                        href={event.externalLink} 
                        target="_blank" 
                        rel="noreferrer"
                        className="btn-primary w-full flex items-center justify-center gap-3 py-5 rounded-2xl group/btn"
                      >
                        <ExternalLink size={24} />
                        <span className="text-sm uppercase font-black tracking-widest">Visit Official Source</span>
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                      </a>
                    ) : (
                      <div className="p-6 glass-premium border-white/5 text-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">
                          Direct Entry • No external link provided
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-8 border-t border-white/5">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500 mb-6">Mastermind Behind Event</p>
                    <div className="flex items-center gap-5">
                      <div className="relative">
                        <img 
                          src={event.organizerId?.avatar || `https://ui-avatars.com/api/?name=${event.organizerId?.name}&background=7c3aed&color=fff`} 
                          alt={event.organizerId?.name}
                          className="w-16 h-16 rounded-2xl object-cover border border-white/10"
                        />
                        <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-accent-purple rounded-lg flex items-center justify-center border-2 border-dark-900">
                          <Star size={10} className="text-white fill-white" />
                        </div>
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-white text-base truncate">{event.organizerId?.name}</h4>
                        <p className="text-[10px] text-accent-purple font-bold uppercase tracking-widest truncate">Verified Organizer</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </aside>
        </div>

        {/* Similar Experience Section */}
        <AnimatePresence>
          {related.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-32 pt-16 border-t border-white/5"
            >
              <div className="flex items-center justify-between mb-16">
                <div>
                  <h3 className="text-4xl font-black italic tracking-tighter uppercase font-display">
                    ECHOES OF <span className="text-accent-purple">{event.category}</span>
                  </h3>
                  <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Experiences you might also resonate with</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {related.map(item => <EventCard key={item._id} event={item} />)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EventDetails;
