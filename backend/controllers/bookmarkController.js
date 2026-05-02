import Bookmark from '../models/Bookmark.js';
import { invalidateTrendingCache } from '../utils/trendingEvents.js';

export const toggleBookmark = async (req, res) => {
  const { eventId } = req.params;
  const userId = req.user._id;

  const existingBookmark = await Bookmark.findOne({ userId, eventId });

  if (existingBookmark) {
    await Bookmark.deleteOne({ _id: existingBookmark._id });
    invalidateTrendingCache();
    res.json({ bookmarked: false });
  } else {
    await Bookmark.create({ userId, eventId });
    invalidateTrendingCache();
    res.json({ bookmarked: true });
  }
};

export const getUserBookmarks = async (req, res) => {
  const bookmarks = await Bookmark.find({ userId: req.user._id }).populate('eventId');
  const events = bookmarks.map(b => b.eventId).filter(e => e !== null);
  res.json(events);
};

export const checkBookmark = async (req, res) => {
  const { eventId } = req.params;
  const bookmark = await Bookmark.findOne({ userId: req.user._id, eventId });
  res.json({ bookmarked: !!bookmark });
};
