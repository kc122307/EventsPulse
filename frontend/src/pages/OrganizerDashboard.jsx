import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { 
  LucideLayoutDashboard, LucideEye, LucideCalendar, LucideHeart, 
  LucidePlus, LucideEdit3, LucideTrash2, LucideTrendingUp, 
  LucideMoreVertical, LucideBarChart3, Radio, Zap, Sparkles, Navigation 
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import toast from 'react-hot-toast';
import { format, subDays } from 'date-fns';
import usePageTitle from '../hooks/usePageTitle';
import { motion, AnimatePresence } from 'framer-motion';

const OrganizerDashboard = () => {
  usePageTitle('Organizer Dashboard');
  const [stats, setStats] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, eventsRes] = await Promise.all([
          api.get('/events/organizer/stats'),
          api.get('/events/organizer/me')
        ]);
        setStats(statsRes.data);
        setEvents(eventsRes.data);

        const mockData = Array.from({ length: 7 }).map((_, i) => ({
          name: format(subDays(new Date(), 6 - i), 'EEE'),
          views: Math.floor((statsRes.data.totalViews / 10) * (Math.random() + 0.5)) || Math.floor(Math.random() * 500),
          bookmarks: Math.floor((statsRes.data.totalBookmarks / 5) * (Math.random() + 0.5)) || Math.floor(Math.random() * 50)
        }));
        setChartData(mockData);

      } catch (error) {
        toast.error('Failed to synchronize dashboard telemetry');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Establish destructive erasure of this signal?')) return;
    try {
      await api.delete(`/events/${id}`);
      setEvents(events.filter(e => e._id !== id));
      toast.success('Signal Erased.');
    } catch (error) {
      toast.error('Deletion Interrupted.');
    }
  };

  const filteredEvents = events.filter(e => {
    if (filter === 'upcoming') return new Date(e.date) >= new Date();
    if (filter === 'past') return new Date(e.date) < new Date();
    return true;
  });

  if (loading) {
    return (
      <div className="h-screen flex flex-col items-center justify-center space-y-6">
        <div className="mesh-overlay opacity-20" />
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-primary/60 animate-pulse">Syncing Telemetry HUD...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-32 px-6 md:px-12 relative overflow-hidden">
      {/* Mesh Atmosphere */}
      <div className="mesh-overlay opacity-30 fixed inset-0 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
          <header className="space-y-6">
            <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 text-primary"
            >
                 <Radio className="w-5 h-5 animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Analytics Station v2.0 Absolute</span>
            </motion.div>
            <h1 className="text-6xl md:text-8xl font-black font-heading uppercase italic tracking-tighter leading-none">
                Organizer <br /> <span className="text-primary italic">Terminal</span>
            </h1>
            <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] max-w-sm">
                Real-time mapping of urban resonance frequency and attendee synchronization telemetry.
            </p>
          </header>

          <Link to="/add-event">
            <button className="btn-elite group py-6 px-16 text-sm">
                Create Event
                <LucidePlus className="w-6 h-6 ml-4 inline-block group-hover:rotate-90 transition-transform" />
            </button>
          </Link>
        </div>

        {/* HUD Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { label: 'Total Frequencies', value: stats?.totalEvents || 0, icon: LucideCalendar, color: 'primary' },
            { label: 'Spectrum Views', value: stats?.totalViews?.toLocaleString() || 0, icon: LucideEye, color: 'blue' },
            { label: 'Upcoming Bulses', value: stats?.upcomingEvents || 0, icon: LucideTrendingUp, color: 'green' },
            { label: 'Resonance Saves', value: stats?.totalBookmarks || 0, icon: LucideHeart, color: 'primary' }
          ].map((stat, i) => (
            <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-10 border-white/5 bg-white/[0.02] flex items-center gap-8 group hover:bg-white/[0.04] transition-all relative overflow-hidden"
            >
              <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-500 group-hover:scale-110 ${
                stat.color === 'primary' ? 'bg-primary/10 text-primary' :
                stat.color === 'blue' ? 'bg-blue-500/10 text-blue-500' :
                'bg-green-500/10 text-green-500'
              }`}>
                <stat.icon size={32} />
                <div className="absolute inset-0 bg-primary/20 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-white/20 mb-2">{stat.label}</p>
                <p className="text-4xl font-black text-white italic tracking-tighter">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Analytics Layer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-2 glass-card border-white/5 p-12 bg-card/60 backdrop-blur-3xl shadow-2xl space-y-12"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <LucideBarChart3 className="text-primary" size={20} />
                  </div>
                  <h3 className="font-black text-xl uppercase italic tracking-tighter">Resonance Flow</h3>
              </div>
              <div className="flex items-center gap-6">
                   <div className="flex items-center gap-3 text-[9px] font-black tracking-widest text-white/20 uppercase">
                        <span className="w-2 h-2 rounded-full bg-primary" /> Signal View Strength
                   </div>
                   <select className="bg-white/5 border border-white/10 rounded-xl px-6 py-2.5 text-[10px] font-black uppercase tracking-widest outline-none focus:border-primary/50 transition-all appearance-none cursor-pointer">
                        <option>Last 7 Cycles</option>
                        <option>Last 30 Cycles</option>
                  </select>
              </div>
            </div>
            
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FF2D8B" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#FF2D8B" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'rgba(255,255,255,0.1)', fontSize: 10, fontWeight: 900 }} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: 'rgba(255,255,255,0.1)', fontSize: 10, fontWeight: 900 }} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,45,139,0.2)', borderRadius: '20px', padding: '16px' }}
                    itemStyle={{ fontSize: '10px', fontWeight: 900, textTransform: 'uppercase', color: '#FF2D8B' }}
                    cursor={{ stroke: '#FF2D8B', strokeWidth: 1 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#FF2D8B" 
                    strokeWidth={4} 
                    fillOpacity={1} 
                    fill="url(#colorViews)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-card border-white/5 p-12 bg-card/60 backdrop-blur-3xl shadow-2xl flex flex-col justify-between space-y-12"
          >
            <div className="space-y-10">
              <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center">
                    <LucideHeart className="text-pink-500" size={20} />
                  </div>
                  <h3 className="font-black text-xl uppercase italic tracking-tighter">Interaction HUD</h3>
              </div>
              
              <div className="space-y-10">
                <div className="space-y-4">
                  <div className="flex justify-between text-[10px] font-black mb-2 uppercase tracking-[0.3em]">
                    <span className="text-white/20">Resonance Rate</span>
                    <span className="text-primary">
                      {stats?.totalViews > 0 ? ((stats.totalBookmarks / stats.totalViews) * 100).toFixed(1) : 0}%
                    </span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${stats?.totalViews > 0 ? Math.min((stats.totalBookmarks / stats.totalViews) * 100, 100) : 0}%` }}
                      transition={{ duration: 1.5, ease: "circOut" }}
                      className="h-full bg-primary rounded-full shadow-[0_0_15px_rgba(255,45,139,0.5)]"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                   <div className="flex justify-between text-[10px] font-black mb-2 uppercase tracking-[0.3em]">
                    <span className="text-white/20">Sync Reliability</span>
                    <span className="text-blue-500">92.4%</span>
                  </div>
                  <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '92.4%' }}
                        transition={{ duration: 1.5, ease: "circOut", delay: 0.2 }}
                        className="h-full bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10 relative overflow-hidden group">
              <Zap className="absolute -right-6 -bottom-6 w-32 h-32 text-primary/5 group-hover:scale-125 transition-transform duration-1000" />
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4">Establishing Authority</p>
              <p className="text-[11px] text-white/40 leading-relaxed font-bold uppercase tracking-widest italic">
                Absolute frequency dominance requires consistent signal strength. Update your banners every 30 cycles.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Signal Registry */}
        <div className="glass-card border-white/5 bg-card/60 backdrop-blur-3xl shadow-2xl overflow-hidden">
          <div className="p-10 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="flex items-center gap-4">
                 <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <LucideCalendar className="text-primary" size={20} />
                 </div>
                 <h3 className="font-black text-2xl uppercase italic tracking-tighter">Signal Registry</h3>
            </div>
            
            <div className="flex bg-black/40 rounded-[1.5rem] p-1.5 border border-white/5">
              {['all', 'upcoming', 'past'].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-10 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    filter === f ? 'bg-primary text-white shadow-[0_10px_25px_rgba(255,45,139,0.4)]' : 'text-white/20 hover:text-white/40'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-white/5 bg-white/[0.01]">
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest">Pulse Entity</th>
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest">Spectrum</th>
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest">Temporal</th>
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest">Resonance</th>
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest">Status</th>
                  <th className="px-10 py-6 text-[10px] font-black text-white/20 uppercase tracking-widest text-right">Synchronization</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredEvents.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-10 py-32 text-center text-white/10 italic text-xl uppercase font-heading font-black tracking-widest">
                      Void Detected in the Stream.
                    </td>
                  </tr>
                ) : (
                  filteredEvents.map((e) => (
                    <tr key={e._id} className="hover:bg-white/[0.01] transition-colors group">
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-6">
                          <div className="w-20 h-20 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary/40 transition-colors">
                            <img 
                                src={e.image || '/placeholder-event.jpg'} 
                                alt={e.title}
                                className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                            />
                          </div>
                          <div className="space-y-1">
                            <p className="font-black text-xl font-heading uppercase italic tracking-tighter line-clamp-1">{e.title}</p>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">{e.city} // {e.locationName}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <span className="text-[9px] font-black py-2 px-6 bg-white/5 rounded-full border border-white/5 text-white/40 uppercase tracking-widest">
                          {e.category}
                        </span>
                      </td>
                      <td className="px-10 py-8 text-[10px] font-black uppercase tracking-widest text-white/20">
                        {format(new Date(e.date), 'MMM d, yyyy')}
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-3 text-white">
                          <LucideEye size={16} className="text-secondary" />
                          <span className="text-xl font-black font-heading italic tracking-tighter">{e.views}</span>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className={`inline-flex items-center gap-3 px-6 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${
                          new Date(e.date) >= new Date() ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-white/20'
                        }`}>
                          <div className={`w-2 h-2 rounded-full ${new Date(e.date) >= new Date() ? 'bg-green-400 animate-pulse' : 'bg-white/10'}`} />
                          {new Date(e.date) >= new Date() ? 'Pulse Active' : 'Frequency Faded'}
                        </div>
                      </td>
                      <td className="px-10 py-8 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-40 group-hover:opacity-100 transition-opacity">
                          <Link 
                            to={`/events/${e._id}/edit`}
                            className="w-12 h-12 flex items-center justify-center glass-card border-white/5 text-white/40 hover:text-primary hover:border-primary/40 transition-all"
                          >
                            <LucideEdit3 size={20} />
                          </Link>
                          <button 
                            onClick={() => handleDelete(e._id)}
                            className="w-12 h-12 flex items-center justify-center glass-card border-white/5 text-white/40 hover:text-red-500 hover:bg-red-500/10 transition-all"
                          >
                            <LucideTrash2 size={20} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      {/* Global Absolute Footer Badge */}
      <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 text-white/5 italic">
           <Zap className="w-3 h-3" />
           <span className="text-[8px] font-black uppercase tracking-[0.4em]">Analytics Station v2.0 Absolute</span>
      </div>
    </div>
  );
};

export default OrganizerDashboard;
