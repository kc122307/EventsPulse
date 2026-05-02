import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Radio, Zap, Sparkles, Music, Cpu, Trophy, Utensils, Palette, Briefcase, GraduationCap, HeartPulse, Laptop, Globe } from 'lucide-react';

const categories = [
    { id: 'Music', label: 'Music & Parties', icon: Music, color: 'from-purple-500/20', glow: 'shadow-purple-500/10' },
    { id: 'Tech', label: 'Tech & Startups', icon: Cpu, color: 'from-blue-500/20', glow: 'shadow-blue-500/10' },
    { id: 'Sports', label: 'Sports & Active', icon: Trophy, color: 'from-emerald-500/20', glow: 'shadow-emerald-500/10' },
    { id: 'Food', label: 'Food & Drinks', icon: Utensils, color: 'from-orange-500/20', glow: 'shadow-orange-500/10' },
    { id: 'Art', label: 'Art & Culture', icon: Palette, color: 'from-pink-500/20', glow: 'shadow-pink-500/10' },
    { id: 'Business', label: 'Business & Networking', icon: Briefcase, color: 'from-cyan-500/20', glow: 'shadow-cyan-500/10' },
    { id: 'Education', label: 'Education & Workshops', icon: GraduationCap, color: 'from-lime-500/20', glow: 'shadow-lime-500/10' },
    { id: 'Health', label: 'Health & Wellness', icon: HeartPulse, color: 'from-rose-500/20', glow: 'shadow-rose-500/10' },
    { id: 'Other', label: 'Other Frequencies', icon: Globe, color: 'from-slate-500/20', glow: 'shadow-slate-500/10' }
];

const CategoryGrid = () => {
    const navigate = useNavigate();

    return (
        <section className="space-y-12">
            <div className="flex items-center justify-between">
                <div className="space-y-2">
                    <div className="flex items-center gap-3 text-primary">
                         <Radio className="w-4 h-4 animate-pulse" />
                         <span className="text-[10px] font-black uppercase tracking-[0.4em]">Frequency Spectrum</span>
                    </div>
                    <h2 className="text-4xl font-black font-heading uppercase italic tracking-tighter">Engineered <span className="text-primary italic">Resonance</span></h2>
                </div>
                <div className="hidden md:block">
                     <p className="text-[10px] font-bold uppercase tracking-widest text-white/10 max-w-xs text-right">
                         Select a core pulse to filter the urban discovery stream by elite frequency clusters.
                     </p>
                </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {categories.map((cat, idx) => (
                    <motion.button
                        key={cat.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        viewport={{ once: true }}
                        onClick={() => navigate(`/discover?category=${cat.id}`)}
                        className={`glass-card p-10 md:p-12 flex flex-col items-center justify-center gap-8 group relative overflow-hidden transition-all duration-500 bg-linear-to-br transition-all ${cat.color} to-transparent border-white/5 hover:border-white/20 hover:scale-[1.02] hover:bg-white/5 ${cat.glow}`}
                    >
                        {/* Interactive Background Elements */}
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                             <Sparkles className="w-12 h-12" />
                        </div>
                        
                        <div className="w-20 h-20 rounded-[2.5rem] bg-white/5 flex items-center justify-center relative transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                            <cat.icon className="w-10 h-10 text-white/40 group-hover:text-primary transition-colors" />
                            <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full scale-0 group-hover:scale-100 transition-transform duration-700" />
                        </div>
                        
                        <div className="space-y-2 text-center relative z-10">
                            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 group-hover:text-white transition-colors">
                                {cat.label}
                            </span>
                            <div className="flex justify-center">
                                 <div className="w-0 h-[1.5px] bg-primary group-hover:w-full transition-all duration-500" />
                            </div>
                        </div>

                        {/* Rank indicator for elite feel */}
                        <div className="absolute bottom-4 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0 transition-transform">
                             <span className="text-[8px] font-black uppercase tracking-widest text-primary">Establish Link</span>
                             <Zap className="w-3 h-3 text-primary animate-pulse" />
                        </div>
                    </motion.button>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;
