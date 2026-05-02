import Event from '../models/Event.js';
import Bookmark from '../models/Bookmark.js';
import Review from '../models/Review.js';
import asyncHandler from 'express-async-handler';
import { getCachedTrendingEvents, invalidateTrendingCache } from '../utils/trendingEvents.js';

// Haversine formula utility
const haversineDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2)**2 +
    Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
    Math.sin(dLon/2)**2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

// @desc    Get all events with filters
// @route   GET /api/events
// @access  Public
export const getEvents = asyncHandler(async (req, res) => {
  const { category, city, date, isOnline, search, lat, lng, radius, sort, page = 1, limit = 12, dateFilter } = req.query;

  let query = {};

  if (category) query.category = category;
  if (city) query.city = new RegExp(city, 'i');
  if (isOnline === 'true') query.isOnline = true;
  if (search) {
    query.$text = { $search: search };
  }

  // Advanced Date Filtering
  if (dateFilter) {
    const now = new Date();
    let start = new Date();
    let end = new Date();

    if (dateFilter === 'today') {
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    } else if (dateFilter === 'tomorrow') {
      start.setDate(now.getDate() + 1);
      start.setHours(0, 0, 0, 0);
      end.setDate(now.getDate() + 1);
      end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    } else if (dateFilter === 'this-week') {
      end.setDate(now.getDate() + 7);
      query.date = { $gte: start, $lte: end };
    } else if (dateFilter === 'weekend') {
      const today = now.getDay();
      const distToFri = today <= 5 ? 5 - today : 0;
      start.setDate(now.getDate() + distToFri);
      start.setHours(12, 0, 0, 0); 
      end.setDate(start.getDate() + 3);
      query.date = { $gte: start, $lte: end };
    }
  } else if (date) {
    query.date = { $gte: new Date(date) };
  }

  let sortOption = { date: 1 };
  if (sort === 'trending') sortOption = { views: -1 };
  if (sort === 'newest') sortOption = { createdAt: -1 };

  let events = await Event.find(query)
    .populate('organizerId', 'name avatar')
    .sort(sortOption);

  // Calculate distance for ALL events if coordinates provided
  if (lat && lng) {
    events = events.map(e => {
      const distance = haversineDistance(+lat, +lng, e.latitude, e.longitude);
      return { ...e.toObject(), distance };
    });

    // Filter by radius ONLY if explicitly requested
    if (radius) {
      events = events.filter(e => e.distance <= +radius);
    }

    // Sort by distance if requested or if it's a proximity search
    if (sort === 'distance' || (!sort && lat && lng)) {
      events.sort((a, b) => a.distance - b.distance);
    }
  }

  const total = events.length;
  const paginatedEvents = events.slice((page - 1) * limit, page * limit);

  res.json({
    events: paginatedEvents,
    total,
    page: Number(page),
    pages: Math.ceil(total / limit)
  });
});

// @desc    Get trending events
export const getTrendingEvents = asyncHandler(async (req, res) => {
  const events = await getCachedTrendingEvents(req.query.limit);
  res.json(events);
});

// @desc    Get featured events
export const getFeaturedEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ isFeatured: true })
    .limit(6)
    .populate('organizerId', 'name avatar');
  res.json(events);
});

// @desc    Get single event by ID
export const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { $inc: { views: 1 } },
    { new: true }
  ).populate('organizerId', 'name avatar bio');

  if (event) {
    res.json(event);
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

// @desc    Track event share count
// @route   POST /api/events/:id/share
// @access  Public
export const trackEventShare = asyncHandler(async (req, res) => {
  const event = await Event.findByIdAndUpdate(
    req.params.id,
    { $inc: { shareCount: 1 } },
    { new: true, select: 'shareCount' }
  );

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  invalidateTrendingCache();
  res.json({ shareCount: event.shareCount });
});

// @desc    Create event
export const createEvent = asyncHandler(async (req, res) => {
  const event = new Event({
    ...req.body,
    organizerId: req.user._id
  });
  const createdEvent = await event.save();
  res.status(201).json(createdEvent);
});

// @desc    Update event
export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (event) {
    if (event.organizerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this event' });
    }
    Object.assign(event, req.body);
    const updatedEvent = await event.save();
    res.json(updatedEvent);
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

// @desc    Delete event
export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (event) {
    if (event.organizerId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this event' });
    }
    await Event.deleteOne({ _id: event._id });
    res.json({ message: 'Event removed' });
  } else {
    res.status(404).json({ message: 'Event not found' });
  }
});

// @desc    Get organizer events
export const getOrganizerEvents = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizerId: req.user._id }).sort({ createdAt: -1 });
  res.json(events);
});

// @desc    Get organizer stats
export const getOrganizerStats = asyncHandler(async (req, res) => {
  const events = await Event.find({ organizerId: req.user._id });
  const totalEvents = events.length;
  const totalViews = events.reduce((acc, curr) => acc + curr.views, 0);
  const upcomingEvents = events.filter(e => e.date > new Date()).length;
  
  // Count bookmarks for these events
  const eventIds = events.map(e => e._id);
  const totalBookmarks = await Bookmark.countDocuments({ eventId: { $in: eventIds } });

  res.json({
    totalEvents,
    totalViews,
    upcomingEvents,
    totalBookmarks
  });
});

// @desc    Search suggestions
export const searchSuggestions = asyncHandler(async (req, res) => {
  const { q } = req.query;
  if (!q) return res.json([]);
  
  const suggestions = await Event.find(
    { $text: { $search: q } },
    { score: { $meta: 'textScore' } }
  )
  .sort({ score: { $meta: 'textScore' } })
  .limit(6)
  .select('title city');

  res.json(suggestions);
});
