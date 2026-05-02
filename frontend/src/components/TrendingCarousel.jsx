import React from 'react';
import { motion } from 'framer-motion';
import { EventCard } from './event-card';
import { Zap, Radio, TrendingUp, Sparkles, Navigation } from 'lucide-react';
import { Link } from 'react-router-dom';

const TrendingCarousel = ({ events }) => {
    if (!events || events.length === 0) return null;

    return (
        <section className="space-y-12 py-12 relative overflow-hidden">
            {/* Background atmosphere specifically for trending */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 blur-[150px] -z-10 animate-pulse" />
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <motion.div 
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 text-primary"
                    >
                         <TrendingUp className="w-5 h-5 animate-pulse" />
                         <span className="text-[10px] font-black uppercase tracking-[0.4em]">High-Resonance Stream</span>
                    </motion.div>
                    <h2 className="text-5xl md:text-7xl font-black font-heading uppercase italic tracking-tighter leading-none">
                        Urban <br /> <span className="text-primary italic">Pulse Feed</span>
                    </h2>
                </div>
                
                <div className="flex items-center gap-10">
                     <div className="hidden lg:flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-white/20 border-r border-white/5 pr-10">
                          <Navigation className="w-4 h-4" />
                          <span>Mapping Trending Signals</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                     </div>
                     <Link to="/discover">
                        <button className="btn-elite px-10 h-14 text-[10px]">
                            Expand Spectrum
                        </button>
                     </Link>
                </div>
            </div>

            <div className="relative group">
                <div className="flex overflow-x-auto no-scrollbar gap-10 pb-12 snap-x snap-mandatory px-4 -mx-4">
                    {events.map((event, idx) => (
                        <motion.div
                            key={event._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="min-w-[320px] md:min-w-[420px] snap-start relative"
                        >
                            {/* Pulse Rank Badge */}
                            <div className="absolute top-6 left-6 z-20 flex items-center gap-2 px-6 py-2 glass-card bg-primary text-white border-white/20 shadow-2xl shadow-primary/20 scale-90 md:scale-100">
                                 <Sparkles className="w-4 h-4 fill-white" />
                                 <span className="text-[9px] font-black uppercase tracking-widest">Pulse #{idx + 1}</span>
                            </div>
                            
                            <EventCard
                                id={event._id}
                                title={event.title}
                                image={event.image}
                                category={event.category}
                                date={new Date(event.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                                location={event.city}
                                price={event.price > 0 ? `₹${event.price}` : "Free"}
                                // matchScore added for elite feel
                                matchScore={98 - idx}
                            />
                        </motion.div>
                    ))}
                    
                    {/* View More Crystal */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="min-w-[320px] flex items-center justify-center snap-start"
                    >
                        <Link 
                            to="/discover" 
                            className="glass-card w-full aspect-square md:aspect-auto md:h-full flex flex-col items-center justify-center space-y-6 hover:bg-white/5 transition-all group border-white/5 hover:border-primary/20 p-20"
                        >
                            <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center group-hover:scale-110 group-hover:border-primary transition-all duration-500">
                                 <Radio className="w-8 h-8 text-white/20 group-hover:text-primary animate-pulse" />
                            </div>
                            <div className="text-center space-y-2">
                                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-hover:text-white">Full Spectrum</span>
                                <div className="h-[2px] w-0 bg-primary mx-auto group-hover:w-full transition-all duration-500" />
                            </div>
                        </Link>
                    </motion.div>
                </div>
                
                {/* Horizontal Indicators */}
                <div className="flex justify-center gap-4">
                     {events.slice(0, 5).map((_, i) => (
                         <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors" />
                     ))}
                </div>
            </div>
        </section>
    );
};

export default TrendingCarousel;
