import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LucideMail, LucideLock, LucideArrowRight, LucideCalendar } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/discover';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;
    setIsLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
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
          className="w-full max-w-md space-y-10"
        >
          <div className="text-center group">
            <Link to="/" className="inline-flex items-center justify-center w-16 h-16 bg-accent-purple rounded-2xl mb-6 shadow-[0_0_20px_rgba(124,58,237,0.4)] group-hover:scale-110 transition-transform">
              <LucideCalendar size={32} className="text-white" />
            </Link>
            <h2 className="text-4xl font-black mb-2 italic">Welcome <span className="text-accent-purple">Back</span></h2>
            <p className="text-gray-500 font-medium">Log in to your EventPulse account.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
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
                  placeholder="Password"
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
                <>Sign In <LucideArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
              )}
            </button>
          </form>

          <p className="text-center text-gray-500 text-sm font-medium">
            Don't have an account? <Link to="/register" className="text-accent-purple font-bold hover:underline">Create one →</Link>
          </p>
        </motion.div>
      </div>

      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-dark-900 border-l border-white/5">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-purple/20 via-transparent to-accent-blue/10"></div>
        {/* Decorative elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="w-64 h-64 bg-accent-purple rounded-full blur-[100px] opacity-20"></div>
            <div className="relative glass-card p-12 border-white/10 max-w-sm rotate-3 hover:rotate-0 transition-transform duration-500">
               <span className="text-6xl mb-4 block">🎫</span>
               <h3 className="text-3xl font-black mb-4 leading-tight">Your gateway to the best events.</h3>
               <p className="text-gray-500 font-medium italic">"Find yourself where the magic happens. EventPulse makes it effortless."</p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
