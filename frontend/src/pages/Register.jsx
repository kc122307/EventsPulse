import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LucideUser, LucideLock, LucideMail, LucideArrowRight, LucideCalendar, LucideBriefcase, LucideUsers } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // 'user' or 'organizer'
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await register(name, email, password, role);
      navigate('/discover');
    } catch (error) {
      // toast handled in context
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-73px)] flex">
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-dark-950">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md space-y-8"
        >
          <div className="text-center group">
            <Link to="/" className="inline-flex items-center justify-center w-16 h-16 bg-accent-purple rounded-2xl mb-6 shadow-[0_0_20px_rgba(124,58,237,0.4)] group-hover:scale-110 transition-transform">
              <LucideCalendar size={32} className="text-white" />
            </Link>
            <h2 className="text-4xl font-black mb-2 italic">Join <span className="text-accent-purple">EventPulse</span></h2>
            <p className="text-gray-500 font-medium">Create an account to start your journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button
                type="button"
                onClick={() => setRole('user')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                  role === 'user' 
                    ? 'border-accent-purple bg-accent-purple/10 text-accent-purple shadow-lg shadow-purple-500/10' 
                    : 'border-white/5 bg-white/[0.03] text-gray-500 hover:border-white/20'
                }`}
              >
                <LucideUsers size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest">Attend Events</span>
              </button>
              <button
                type="button"
                onClick={() => setRole('organizer')}
                className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${
                  role === 'organizer' 
                    ? 'border-accent-cyan bg-accent-cyan/10 text-accent-cyan shadow-lg shadow-cyan-500/10' 
                    : 'border-white/5 bg-white/[0.03] text-gray-500 hover:border-white/20'
                }`}
              >
                <LucideBriefcase size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest">Host Events</span>
              </button>
            </div>

            <div className="space-y-4">
              <div className="relative group">
                <LucideUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-accent-purple transition-colors" size={18} />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-12 py-4 outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] transition-all font-medium"
                />
              </div>
              <div className="relative group">
                <LucideMail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-accent-purple transition-colors" size={18} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-12 py-4 outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] transition-all font-medium"
                />
              </div>
              <div className="relative group">
                <LucideLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-accent-purple transition-colors" size={18} />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password (min. 6 characters)"
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-12 py-4 outline-none focus:border-accent-purple/50 focus:bg-white/[0.05] transition-all font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-accent-purple hover:bg-accent-purple/90 disabled:opacity-50 text-white font-black py-4 rounded-xl transition-all shadow-xl shadow-purple-500/20 active:scale-95 flex items-center justify-center gap-2 group"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>Create Account <LucideArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm font-medium">
            Already have an account? <Link to="/login" className="text-accent-purple font-bold hover:underline">Log in here →</Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-dark-900 border-l border-white/5">
        <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/20 via-transparent to-accent-pink/10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-64 h-64 bg-accent-pink rounded-full blur-[100px] opacity-20"></div>
            <div className="relative glass-card p-12 border-white/10 max-w-sm -rotate-3 hover:rotate-0 transition-transform duration-500">
               <span className="text-6xl mb-4 block">👋</span>
               <h3 className="text-3xl font-black mb-4 leading-tight">Start organizing or attending today.</h3>
               <p className="text-gray-500 font-medium italic">"The best way to predict the future is to create it. Join our vibrant community now."</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
