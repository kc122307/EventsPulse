import React from 'react';
import { Heart, Sparkles, Zap } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';
import { motion, AnimatePresence } from 'framer-motion';

const BookmarkButton = ({ eventId, className = "" }) => {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(eventId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleBookmark(eventId);
      }}
      className={`relative group h-12 w-12 flex items-center justify-center glass-card border-white/10 hover:border-primary/40 transition-all duration-500 overflow-hidden ${className}`}
    >
      <AnimatePresence mode="wait">
        <motion.div
           key={bookmarked ? 'active' : 'inactive'}
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           exit={{ scale: 0.8, opacity: 0 }}
           transition={{ duration: 0.3, type: "spring", stiffness: 400, damping: 25 }}
        >
          {bookmarked ? (
            <Heart className="w-5 h-5 text-primary fill-primary drop-shadow-[0_0_10px_rgba(255,45,139,0.5)]" />
          ) : (
            <Heart className="w-5 h-5 text-white/20 group-hover:text-white transition-colors" />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Synchronicity Pulse Animation */}
      {bookmarked && (
        <motion.div
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 3, opacity: 0 }}
          transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
          className="absolute inset-0 bg-primary/20 rounded-full pointer-events-none"
        />
      )}

      {/* Hover Status indicator */}
      <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
           <Sparkles className="w-2 h-2 text-primary animate-pulse" />
      </div>

      <div className="absolute inset-0 bg-linear-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
    </button>
  );
};

export default BookmarkButton;
