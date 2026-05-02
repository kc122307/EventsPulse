import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Radio, Zap, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFound = () => {
    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-6 md:p-12">
            {/* Global Mesh Atmosphere */}
            <div className="mesh-overlay opacity-40 fixed inset-0 pointer-events-none" />
            
            <header className="relative z-10 text-center space-y-12 max-w-4xl">
                <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-3 text-white/20"
                >
                     <Radio className="w-5 h-5 animate-pulse" />
                     <span className="text-[10px] font-black uppercase tracking-[0.6em]">Error Code 404 // Connection Lost</span>
                </motion.div>
                
                <div className="space-y-6">
                    <h1 className="text-[12rem] md:text-[20rem] font-black font-heading uppercase italic tracking-[ -0.1em] leading-none text-white/5 relative">
                        VOID
                        <motion.span 
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                            className="absolute inset-0 text-white/[0.02] translate-x-4 translate-y-4"
                        >
                            VOID
                        </motion.span>
                    </h1>
                    
                    <h2 className="text-4xl md:text-6xl font-black font-heading uppercase italic tracking-tighter leading-none text-white relative z-10">
                        Signal <span className="text-primary">Dissipated</span>
                    </h2>
                </div>
                
                <p className="text-[11px] font-bold text-white/20 uppercase tracking-[0.4em] max-w-sm mx-auto leading-relaxed italic">
                    The frequency you are attempting to tune into has collapsed into the urban ether. Realign your discovery algorithm.
                </p>
            </header>

            <main className="relative z-10 pt-20 flex flex-col items-center gap-12">
                <div className="flex gap-8">
                    <Link to="/">
                        <button className="btn-elite group py-6 px-16 text-sm">
                            Initialize Escape
                            <ArrowLeft className="w-6 h-6 ml-4 inline-block group-hover:-translate-x-2 transition-transform" />
                        </button>
                    </Link>
                    <Link to="/discover">
                        <button className="glass-card py-6 px-12 text-[10px] font-black uppercase tracking-widest border-white/5 hover:border-primary/20 hover:text-primary transition-all">
                            Discovery Spectrum <Compass className="w-5 h-5 ml-4 inline-block" />
                        </button>
                    </Link>
                </div>
                
                <div className="flex items-center gap-6">
                     <div className="flex items-center gap-3 text-white/5 italic">
                          <Zap className="w-4 h-4" />
                          <span className="text-[9px] font-black uppercase tracking-[0.4em]">Protocol v2.0 Absolute</span>
                     </div>
                     <span className="w-1 h-1 bg-white/5 rounded-full" />
                     <div className="flex items-center gap-3 text-white/5 italic">
                          <Sparkles className="w-4 h-4" />
                          <span className="text-[9px] font-black uppercase tracking-[0.4em]">Etheric Drift Detected</span>
                     </div>
                </div>
            </main>

            {/* Background absolute elements */}
            <div className="absolute top-1/4 -right-64 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[200px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-1/4 -left-64 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[200px] pointer-events-none" />
        </div>
    );
};

export default NotFound;
