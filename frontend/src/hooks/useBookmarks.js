import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export const useBookmarks = () => {
  const { isAuthenticated } = useAuth();
  const [bookmarkedIds, setBookmarkedIds] = useState(new Set());

  useEffect(() => {
    if (!isAuthenticated) return;
    api.get('/bookmarks').then(({ data }) => {
      setBookmarkedIds(new Set(data.map(b => b._id)));
    });
  }, [isAuthenticated]);

  const toggleBookmark = async (eventId) => {
    if (!isAuthenticated) { 
      toast.error('Login to bookmark events'); 
      return; 
    }
    try {
      const { data } = await api.post(`/bookmarks/${eventId}`);
      setBookmarkedIds(prev => {
        const next = new Set(prev);
        data.bookmarked ? next.add(eventId) : next.delete(eventId);
        return next;
      });
      toast.success(data.bookmarked ? 'Event bookmarked!' : 'Bookmark removed');
    } catch (error) {
      toast.error('Failed to toggle bookmark');
    }
  };

  return { bookmarkedIds, toggleBookmark, isBookmarked: id => bookmarkedIds.has(id) };
};
