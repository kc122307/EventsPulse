import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Compass, ShieldCheck, Zap, Globe, 
  ChevronRight, Sparkles, Map as MapIcon, 
  Users, Ticket, Star, Layout 
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="glass-card p-10 group hover:bg-white/[0.05] transition-all relative overflow-hidden"
  >
    <div className="absolute top-0 right-0 w-24 h-24 bg-accent-purple/5 blur-[40px] group-hover:bg-accent-purple/10 transition-colors" />
    <div className="w-14 h-14 rounded-2xl glass-premium flex items-center justify-center text-accent-purple mb-8 group-hover:scale-110 transition-transform">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-black italic uppercase tracking-tighter mb-4 text-white">{title}</h3>
    <p className="text-gray-400 font-medium leading-relaxed">{description}</p>
  </motion.div>
);

const Landing = () => {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div className="bg-dark-950 text-white selection:bg-accent-purple/30">
      {/* Cinematic Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
        {/* Background Visuals */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent-purple/10 rounded-full blur-[140px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-cyan/5 rounded-full blur-[140px]" />
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]" />
        </div>

        <motion.div 
          style={{ scale, opacity }}
          className="relative z-10 flex flex-col items-center text-center max-w-5xl"
        >
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-premium border-white/10 mb-10"
          >
            <Sparkles size={16} className="text-accent-purple" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-300">Elite Experience 2.0</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-7xl md:text-[140px] font-black italic tracking-tighter mb-8 leading-[0.85] font-display"
          >
            DISCOVERY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple via-accent-pink to-accent-purple animate-gradient bg-[length:200%_auto]">REDEFINED</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-2xl text-gray-400 text-lg md:text-2xl font-medium mb-12 leading-relaxed"
          >
            The world's most sophisticated platform for discovering, creating, and experiencing local and global events.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6"
          >
            <Link to="/discover" className="btn-primary flex items-center gap-3 !px-10 !py-5 rounded-2xl group">
              <Compass size={24} />
              <span className="text-sm">Launch Explorer</span>
              <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/register" className="glass-card !bg-white/5 hover:!bg-white/10 !px-10 !py-5 rounded-2xl border-white/10 text-sm font-black uppercase tracking-widest transition-all">
              Join the Elite
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gray-500 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] font-black uppercase tracking-[0.3em]">Vertical Scroll</span>
          <div className="w-0.5 h-12 bg-gradient-to-b from-accent-purple to-transparent rounded-full" />
        </motion.div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="relative py-32 px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-24 gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-black italic tracking-tighter leading-none mb-6 font-display uppercase">
              The <span className="text-accent-purple">Power</span> <br />
              Behind EventPulse
            </h2>
            <p className="text-gray-400 text-lg font-medium">Built with cutting-edge technology to deliver the ultimate event discovery and management experience.</p>
          </div>
          <div className="flex items-center gap-12 text-gray-500 uppercase font-black tracking-widest text-[10px]">
            <div className="flex flex-col items-end">
              <span className="text-white text-3xl font-display italic mb-1">500k+</span>
              <span>Daily Events</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-white text-3xl font-display italic mb-1">1M+</span>
              <span>Active Users</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard 
            icon={MapIcon}
            title="Discovery Engine"
            description="Our advanced geographic discovery system uses real-time mapping to show what's happening exactly where you are."
            delay={0.1}
          />
          <FeatureCard 
            icon={Zap}
            title="Instant Interaction"
            description="Built on a high-concurrency node backbone, every action from booking to reviewing is lightning fast."
            delay={0.2}
          />
          <FeatureCard 
            icon={ShieldCheck}
            title="Trusted Ecosystem"
            description="Verified organizers and a robust community review system ensure transparency in every experience."
            delay={0.3}
          />
        </div>
      </section>

      {/* App Visual Reveal */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 mb-20 text-center">
            <h2 className="text-4xl md:text-6xl font-black italic tracking-tighter mb-6 font-display uppercase">
              A Unified <span className="text-accent-purple">Canvas</span>
            </h2>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-[0.2em] max-w-lg mx-auto">
              A seamless flow between finding inspiration and attending the moment.
            </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[40px] overflow-hidden glass-premium border-white/10 p-2 shadow-[0_0_80px_rgba(0,0,0,0.5)]"
          >
            <div className="bg-dark-900 rounded-[36px] overflow-hidden aspect-[16/9] relative group">
              <img 
                src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=2000" 
                alt="App Interface"
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/20 to-transparent" />
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex flex-col items-center gap-8">
                    <div className="w-24 h-24 rounded-full bg-accent-purple flex items-center justify-center text-white glow-purple group-hover:scale-110 transition-transform">
                        <Star size={40} className="fill-white" />
                    </div>
                    <Link to="/discover" className="glass-premium px-10 py-4 font-black uppercase tracking-widest text-xs hover:bg-white/10 transition-colors">
                        Enter Workspace
                    </Link>
                </div>
              </div>

              {/* Float Elements */}
              <div className="absolute top-12 left-12 p-6 glass-premium rounded-3xl border-white/10 hidden md:block">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent-cyan/20 flex items-center justify-center text-accent-cyan">
                        <Ticket size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Status</p>
                        <p className="text-xs font-bold">12 Active Tickets</p>
                    </div>
                </div>
              </div>
              
              <div className="absolute bottom-12 right-12 p-6 glass-premium rounded-3xl border-white/10 hidden md:block">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-accent-pink/20 flex items-center justify-center text-accent-pink">
                        <Users size={24} />
                    </div>
                    <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-500 mb-1">Network</p>
                        <p className="text-xs font-bold">4.2k Verified Peers</p>
                    </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global Expansion Section */}
      <section className="relative py-32 px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="space-y-10"
                >
                    <div className="w-16 h-16 rounded-2xl glass-premium flex items-center justify-center text-accent-purple glow-purple">
                        <Globe size={32} />
                    </div>
                    <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-[0.9] font-display uppercase">
                        Borderless <br />
                        <span className="text-accent-cyan">Connection</span>
                    </h2>
                    <p className="text-gray-400 text-lg font-medium leading-relaxed max-w-md">
                        Our platform bridge the gap between physical venues and digital planning. Connect with experiences across 120+ countries and 5000+ cities instantly.
                    </p>
                    <div className="flex gap-4">
                        <Link to="/register" className="btn-primary !px-12 !py-5 rounded-2xl text-sm">Become a Citizen</Link>
                    </div>
                </motion.div>
            </div>
            
            <div className="flex-1 grid grid-cols-2 gap-6 relative">
                <div className="absolute inset-0 bg-accent-purple/5 blur-[100px] pointer-events-none" />
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    <div className="aspect-square rounded-3xl overflow-hidden glass-card p-1">
                        <img src="https://images.unsplash.com/photo-1514525253361-bee243870eb2?auto=format&fit=crop&q=80&w=600" alt="Concert" className="w-full h-full object-cover rounded-2xl opacity-50" />
                    </div>
                    <div className="p-8 glass-premium rounded-3xl border-white/5">
                        <h4 className="text-lg font-black italic uppercase tracking-tighter mb-2">Music & Festivals</h4>
                        <p className="text-[10px] uppercase font-bold text-gray-500">2.4k Active Listings</p>
                    </div>
                </motion.div>
                <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="space-y-6 mt-12"
                >
                    <div className="p-8 glass-premium rounded-3xl border-white/5">
                        <h4 className="text-lg font-black italic uppercase tracking-tighter mb-2">Tech Summits</h4>
                        <p className="text-[10px] uppercase font-bold text-gray-500">1.8k Active Listings</p>
                    </div>
                    <div className="aspect-square rounded-3xl overflow-hidden glass-card p-1">
                        <img src="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=600" alt="Exhibition" className="w-full h-full object-cover rounded-2xl opacity-50" />
                    </div>
                </motion.div>
            </div>
        </div>
      </section>

      {/* Final Premium CTA */}
      <section className="py-32 px-8">
        <div className="max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative rounded-[60px] glass-premium border-white/10 p-16 md:p-32 overflow-hidden text-center"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/10 to-transparent" />
                <div className="absolute top-0 right-0 w-[40%] h-[40%] bg-accent-pink/5 blur-[120px]" />
                
                <div className="relative z-10 space-y-12">
                    <div className="w-20 h-20 rounded-3xl glass-premium flex items-center justify-center text-accent-purple mx-auto glow-purple mb-8">
                        <Sparkles size={40} />
                    </div>
                    <h2 className="text-5xl md:text-8xl font-black italic tracking-tighter leading-[0.9] font-display uppercase">
                        The Future of <br />
                        <span className="text-accent-purple">Experience</span> is here
                    </h2>
                    <p className="max-w-xl mx-auto text-gray-400 text-lg font-medium leading-relaxed">
                        Join the most exclusive event discovery community and redefine how you experience the world.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                        <Link to="/register" className="btn-primary !px-16 !py-6 rounded-3xl text-sm">Start Your Journey</Link>
                        <Link to="/login" className="text-xs font-black uppercase tracking-widest text-gray-500 hover:text-white transition-colors">Already a Member? Login</Link>
                    </div>
                </div>
            </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
