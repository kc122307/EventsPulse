import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Map, Layout, Heart, User as UserIcon, LogOut } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Navbar = () => {
  const { user, logout, isOrganizer } = useAuth();
  const location = useLocation();
  const { scrollY } = useScroll();

  const isActive = (path) => location.pathname === path;

  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ['rgba(5, 5, 10, 0)', 'rgba(5, 5, 10, 0.8)']
  );

  const backdropFilter = useTransform(
    scrollY,
    [0, 50],
    ['blur(0px)', 'blur(20px)']
  );

  const borderBottom = useTransform(
    scrollY,
    [0, 50],
    ['1px solid rgba(255, 255, 255, 0)', '1px solid rgba(255, 255, 255, 0.08)']
  );

  return (
    <motion.nav 
      style={{ backgroundColor, backdropFilter, borderBottom }}
      className="sticky top-0 z-50 w-full px-8 py-4 flex items-center justify-between transition-all"
    >
      <Link to="/" className="flex items-center gap-3 group">
        <motion.div 
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="w-9 h-9 bg-accent-purple rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)]"
        >
          <Calendar size={20} className="text-white" />
        </motion.div>
        <span className="text-2xl font-black italic tracking-tighter font-display">
          Event<span className="text-accent-purple">Pulse</span>
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-10">
        {user && [
          ...(isOrganizer ? [
            { name: 'Dashboard', path: '/dashboard' }
          ] : []),
          { name: 'Events', path: '/events' },
          { name: 'Discover', path: '/discover' }
        ].map((link) => (
          <Link 
            key={link.path}
            to={link.path} 
            className={`text-[11px] font-black uppercase tracking-[0.2em] transition-all relative ${
              isActive(link.path) ? 'text-white' : 'text-gray-500 hover:text-white'
            }`}
          >
            {link.name}
            {isActive(link.path) && (
              <motion.div 
                layoutId="navTab"
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-purple"
              />
            )}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-6">
        {user ? (
          <>
            <div className="flex items-center gap-2">
              <Link to="/bookmarks" className="p-2.5 hover:bg-white/5 rounded-full transition-colors relative group">
                <Heart size={22} className={isActive('/bookmarks') ? 'text-accent-pink fill-accent-pink' : 'text-gray-400 group-hover:text-white'} />
              </Link>
              <Link to="/profile" className="p-2.5 hover:bg-white/5 rounded-full transition-colors relative group">
                <UserIcon size={22} className={isActive('/profile') ? 'text-accent-purple' : 'text-gray-400 group-hover:text-white'} />
              </Link>
            </div>
            
            <div className="flex items-center gap-3 pl-6 border-l border-white/10">
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-black uppercase tracking-wider">{user.name}</p>
                <p className="text-[9px] text-accent-purple font-black uppercase tracking-[0.1em]">{user.role}</p>
              </div>
              <button 
                onClick={logout}
                className="p-2.5 hover:bg-red-500/10 rounded-full transition-colors text-gray-500 hover:text-red-400"
                title="Logout"
              >
                <LogOut size={22} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex items-center gap-5">
            <Link to="/login" className="text-[11px] font-black uppercase tracking-widest text-gray-400 hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="btn-primary text-[11px] !px-7 !py-2.5">Sign Up</Link>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
