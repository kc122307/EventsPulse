import { FaGithub, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import { HiOutlineMail, HiOutlineLocationMarker, HiOutlineCalendar } from 'react-icons/hi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark-950 border-t border-white/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-accent-purple rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/20">
              <HiOutlineCalendar size={24} className="text-white" />
            </div>
            <span className="text-xl font-black italic tracking-tighter">Event<span className="text-accent-purple">Pulse</span></span>
          </Link>
          <p className="text-gray-500 text-sm leading-relaxed mb-8 font-medium">
            The ultimate discovery platform for local and global experiences. Find your next memorable moment with EventPulse.
          </p>
          <div className="flex gap-4">
            <a href="https://github.com/kc122307" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-accent-purple hover:text-white transition-all"><FaGithub size={18} /></a>
            <a href="https://www.linkedin.com/in/kunal-chandel123/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-accent-purple hover:text-white transition-all"><FaLinkedinIn size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Platform</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/discover" className="text-gray-500 hover:text-accent-purple transition-colors">Explore</Link></li>
            <li><Link to="/trending" className="text-gray-500 hover:text-accent-purple transition-colors">Trending</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Resources</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li><Link to="/register?role=organizer" className="text-gray-500 hover:text-accent-purple transition-colors">Host an Event</Link></li>
            <li><a href="#" className="text-gray-500 hover:text-accent-purple transition-colors">Support & Policies</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Contact</h4>
          <ul className="space-y-4 text-sm font-bold">
            <li className="flex items-center gap-3 text-gray-500"><HiOutlineMail size={16} className="text-accent-purple" /> support@eventpulse.dev</li>
            <li className="flex items-center gap-3 text-gray-500"><HiOutlineLocationMarker size={16} className="text-accent-purple" /> Bangalore, IN</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-gray-600 text-[10px] font-bold uppercase tracking-widest">© 2026 EventPulse Discovery Platform. Built for the future.</p>
        <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-600">
           <a href="#" className="hover:text-white transition-colors">English (US)</a>
           <a href="#" className="hover:text-white transition-colors">Currency: INR</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
