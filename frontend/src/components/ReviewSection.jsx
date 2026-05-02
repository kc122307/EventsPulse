import { useState, useEffect } from 'react';
import { LucideStar, LucideMoreVertical, LucideTrash2, LucideMessageSquare, Zap, Radio, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import toast from 'react-hot-toast';
import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';

const ReviewSection = ({ eventId }) => {
  const { user, isAuthenticated } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, [eventId]);

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const { data } = await api.get(`/reviews/${eventId}`);
      setReviews(data);
    } catch (error) {
      console.error('Failed to fetch reviews', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) return toast.error('Please select a frequency resonance');
    
    setIsSubmitting(true);
    try {
      const { data } = await api.post(`/reviews/${eventId}`, { rating, comment });
      setReviews([data, ...reviews]);
      setComment('');
      setRating(0);
      toast.success('Resonance Logged.');
      fetchReviews();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Signal Lost: Feedback failed.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Erase this resonance log?')) return;
    try {
      await api.delete(`/reviews/${reviewId}`);
      setReviews(reviews.filter(r => r._id !== reviewId));
      toast.success('Log erased.');
    } catch (error) {
      toast.error('Failed to erase log.');
    }
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) 
    : 0;

  return (
    <div className="space-y-16 py-12">
      {/* resonance Meter HUD */}
      <div className="flex flex-col md:flex-row gap-12 items-start md:items-center p-10 glass-card bg-primary/5 border-primary/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] pointer-events-none rounded-full" />
        
        <div className="flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-3xl border border-white/5 rounded-3xl min-w-[240px] space-y-3 relative z-10">
          <div className="flex items-center gap-2 text-primary animate-pulse mb-1">
               <Radio className="w-3 h-3" />
               <span className="text-[9px] font-black uppercase tracking-[0.4em]">Resonance Meter</span>
          </div>
          <span className="text-8xl font-black font-heading italic tracking-tighter text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">{averageRating}</span>
          <div className="flex gap-1.5 pt-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <LucideStar 
                key={s} 
                size={18} 
                className={s <= Math.round(averageRating) ? 'text-primary fill-primary' : 'text-white/10'} 
              />
            ))}
          </div>
          <span className="text-[10px] font-black uppercase tracking-widest text-white/20 pt-2">{reviews.length} Unified Signals</span>
        </div>

        <div className="flex-1 space-y-5 w-full relative z-10 pt-4 md:pt-0">
          {[5, 4, 3, 2, 1].map((s) => {
            const count = reviews.filter(r => r.rating === s).length;
            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={s} className="flex items-center gap-6 group">
                <span className="text-[10px] font-black text-white/40 w-4 group-hover:text-primary transition-colors">{s}</span>
                <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-full bg-primary shadow-[0_0_15px_rgba(255,45,139,0.5)]" 
                  />
                </div>
                <span className="text-[10px] font-black text-white/10 w-10 text-right">{Math.round(percentage)}%</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* review logging Station */}
      {isAuthenticated && !reviews.some(r => r.userId?._id === user?._id || r.userId === user?._id) ? (
        <form onSubmit={handleSubmit} className="glass-card p-10 md:p-16 border-white/5 relative bg-white/[0.01] overflow-hidden">
          <div className="absolute top-0 right-0 p-10 text-white/5">
               <Sparkles className="w-20 h-20" />
          </div>
          
          <div className="space-y-12 relative z-10">
            <header className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                     <LucideMessageSquare className="w-4 h-4" />
                     <span className="text-[10px] font-black uppercase tracking-[0.4em]">Initialize Resonance Log</span>
                </div>
                <h3 className="text-4xl font-black font-heading uppercase italic tracking-tighter">Share Your <span className="text-primary italic">Pulse</span></h3>
            </header>
            
            <div className="space-y-10">
              <div className="space-y-6">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-1">Frequency Selection</label>
                <div className="flex gap-4">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setRating(s)}
                      className="transition-all duration-300 relative group"
                    >
                      <LucideStar 
                        size={48} 
                        className={`${s <= rating ? 'text-primary fill-primary scale-110' : 'text-white/5 hover:text-white/10'} transition-all`} 
                      />
                      {s === rating && (
                         <motion.div layoutId="star-glow" className="absolute inset-0 bg-primary/20 blur-2xl rounded-full" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <label className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 ml-1">Feedback Resonance</label>
                <div className="relative group/input">
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder="Log your experience in the spectrum..."
                        className="w-full bg-white/[0.03] border border-white/5 rounded-[2rem] p-8 text-xl font-medium text-white placeholder:text-white/5 focus:border-primary/40 focus:bg-white/[0.05] outline-none min-h-[200px] transition-all"
                        maxLength={500}
                    />
                    <div className="absolute bottom-6 right-8 text-[10px] font-black tracking-widest text-white/10 uppercase">{comment.length} / 500 bits</div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || rating === 0}
                className="btn-elite group py-6 px-16 text-sm"
              >
                {isSubmitting ? 'Syncing...' : 'Log Resonance'}
                <Zap className="w-5 h-5 ml-4 inline-block animate-pulse" />
              </button>
            </div>
          </div>
        </form>
      ) : isAuthenticated ? (
          <div className="p-12 glass-card border-primary/20 bg-primary/5 text-center relative overflow-hidden group">
            <div className="flex flex-col items-center gap-4 relative z-10">
                 <Radio className="w-6 h-6 text-primary animate-pulse" />
                 <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">Resonance signature already exists for this pulse.</p>
            </div>
            <div className="absolute inset-0 bg-linear-to-r from-transparent via-primary/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </div>
      ) : (
        <div className="p-12 glass-card border-white/5 text-center space-y-6 bg-white/[0.01]">
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">Establish your ID to synchronize feedback.</p>
          <div className="flex justify-center">
               <a href="/login">
                <button className="btn-elite py-4 px-10 text-[10px]">Initialize Access Portal</button>
               </a>
          </div>
        </div>
      )}

      {/* resonance Stream */}
      <div className="space-y-12">
        <div className="flex items-center gap-4">
             <h3 className="text-sm font-black uppercase tracking-[0.4em] text-white/40">Community Resonance Stream</h3>
             <div className="h-[1px] flex-1 bg-white/5" />
        </div>
        
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-[9px] font-black uppercase tracking-[0.5em] text-primary/60 animate-pulse">Syncing Streams...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-24 glass-card border-white/5 opacity-50 italic text-white/20 font-heading text-xl uppercase tracking-widest">
            Silence in the Spectrum.
          </div>
        ) : (
          <div className="grid gap-8">
            <AnimatePresence>
                {reviews.map((review, idx) => (
                <motion.div 
                    key={review._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="glass-card p-10 md:p-12 border-white/5 hover:border-white/10 transition-all bg-white/[0.01] hover:bg-white/[0.02] flex flex-col md:flex-row gap-10 group"
                >
                    <div className="flex-1 space-y-8">
                        <div className="flex items-start justify-between">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-[2.5rem] overflow-hidden p-[2px] bg-linear-to-br from-primary/40 via-transparent to-transparent group-hover:from-primary transition-all duration-500">
                                    <div className="w-full h-full rounded-[2.4rem] overflow-hidden bg-background">
                                        <img 
                                            src={review.userId?.avatar || `https://ui-avatars.com/api/?name=${review.userId?.name || 'User'}&background=FF2D8B&color=fff&size=200&bold=true`} 
                                            alt={review.userId?.name}
                                            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <h4 className="text-2xl font-black font-heading uppercase italic tracking-tighter text-white leading-tight">{review.userId?.name || 'Anonymous Signal'}</h4>
                                    <div className="flex gap-1.5">
                                        {[1, 2, 3, 4, 5].map((s) => (
                                            <LucideStar 
                                                key={s} 
                                                size={14} 
                                                className={s <= review.rating ? 'text-primary fill-primary' : 'text-white/5'} 
                                            />
                                        ))}
                                    </div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-white/20">{format(new Date(review.createdAt), 'MMM d, yyyy @ HH:mm')}</p>
                                </div>
                            </div>
                            
                            {user?._id === (review.userId?._id || review.userId) && (
                                <button 
                                    onClick={() => handleDelete(review._id)}
                                    className="w-12 h-12 rounded-2xl flex items-center justify-center glass-card border-white/5 text-white/10 hover:text-red-500 hover:bg-red-500/10 transition-all"
                                >
                                    <LucideTrash2 size={20} />
                                </button>
                            )}
                        </div>
                        {review.comment && (
                            <div className="relative">
                                <p className="text-lg text-white/40 font-medium leading-relaxed italic border-l-4 border-primary px-10 py-2">
                                    "{review.comment}"
                                </p>
                            </div>
                        )}
                    </div>
                </motion.div>
                ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
