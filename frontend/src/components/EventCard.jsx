import { Link } from 'react-router-dom';
import { HiOutlineMapPin, HiOutlineCalendar, HiOutlineEye } from 'react-icons/hi2';
import { categoryColors } from '../utils/categoryColors';
import BookmarkButton from './BookmarkButton';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

const EventCard = ({ event, isSelected, onSelect, index = 0 }) => {
  const category = categoryColors[event.category] || categoryColors.Other;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => onSelect && onSelect(event._id)}
      className={`group glass-card overflow-hidden cursor-pointer flex flex-col h-full ${
        isSelected ? 'ring-2 ring-accent-purple border-accent-purple/50' : ''
      }`}
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={event.image || '/placeholder-event.jpg'} 
          alt={event.title}
          className="event-card-img"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />
        
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className={`category-pill !text-[9px] border ${category.tw} glass-premium`}>
            {category.icon} {event.category}
          </span>
        </div>
        
        <div className="absolute top-3 right-3">
          <BookmarkButton eventId={event._id} />
        </div>

        {event.price === 0 && (
          <div className="absolute bottom-3 left-3 bg-green-500/90 text-white px-2 py-0.5 rounded-lg text-[9px] font-black tracking-widest uppercase shadow-lg">
            FREE
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center gap-2 text-accent-purple-light text-[10px] font-black uppercase tracking-widest mb-2">
          <HiOutlineCalendar size={12} className="text-accent-purple" />
          {format(new Date(event.date), 'EEE, MMM d')}
        </div>
        
        <h3 className="text-base font-bold leading-tight line-clamp-2 mb-2 group-hover:text-accent-purple-light transition-colors font-display text-white">
          {event.title}
        </h3>

        <div className="flex items-center justify-between gap-1.5 text-gray-400 text-xs mb-4">
          <div className="flex items-center gap-1.5 min-w-0">
            <HiOutlineMapPin size={14} className="text-gray-500 flex-shrink-0" />
            <span className="truncate font-medium">{event.city}</span>
          </div>
          {event.distance !== undefined && event.distance !== null && (
            <span className="flex-shrink-0 bg-accent-cyan/10 text-accent-cyan px-2 py-0.5 rounded-lg text-[9px] font-black tracking-widest uppercase">
              {(+event.distance).toFixed(1)} km
            </span>
          )}
        </div>

        <div className="mt-auto pt-3 border-t border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
            <HiOutlineEye size={14} />
            {event.views?.toLocaleString() || '0'}
          </div>
          <Link 
            to={`/events/${event._id}`}
            className="text-[10px] font-black uppercase tracking-widest text-accent-purple hover:text-white transition-all hover:scale-105"
          >
            Details →
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
