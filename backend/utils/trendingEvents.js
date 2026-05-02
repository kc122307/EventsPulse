import Event from '../models/Event.js';
import Bookmark from '../models/Bookmark.js';

const DEFAULT_LIMIT = 8;
const MAX_LIMIT = 50;
const DEFAULT_REFRESH_HOURS = 3;

const trendingCache = {
  events: [],
  lastUpdatedAt: 0,
  refreshPromise: null,
  refreshTimer: null,
};

const getRefreshIntervalMs = () => {
  const hours = Number(process.env.TRENDING_REFRESH_HOURS || DEFAULT_REFRESH_HOURS);
  const safeHours = Number.isFinite(hours) && hours > 0 ? hours : DEFAULT_REFRESH_HOURS;
  return safeHours * 60 * 60 * 1000;
};

const normalizeLimit = (limit) => {
  const numeric = Number(limit);
  if (!Number.isFinite(numeric) || numeric <= 0) return DEFAULT_LIMIT;
  return Math.min(Math.floor(numeric), MAX_LIMIT);
};

const getTodayStart = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};

const calculateTrendingScore = ({ views = 0, saveCount = 0, shareCount = 0, createdAt, date }) => {
  const now = Date.now();
  const createdAtTime = new Date(createdAt || now).getTime();
  const eventTime = new Date(date || now).getTime();

  const ageHours = Math.max(0, (now - createdAtTime) / (1000 * 60 * 60));
  const hoursToEvent = Math.max(0, (eventTime - now) / (1000 * 60 * 60));

  const viewScore = Math.log10(views + 1) * 22;
  const saveScore = saveCount * 14;
  const shareScore = shareCount * 18;
  const freshnessScore = Math.max(0, (72 - ageHours) / 72) * 20;
  const upcomingBoost = Math.max(0, (96 - hoursToEvent) / 96) * 8;

  return Number((viewScore + saveScore + shareScore + freshnessScore + upcomingBoost).toFixed(3));
};

const computeTrendingEvents = async () => {
  const events = await Event.find({ date: { $gte: getTodayStart() } })
    .populate('organizerId', 'name avatar')
    .lean();

  if (!events.length) return [];

  const eventIds = events.map((event) => event._id);
  const saves = await Bookmark.aggregate([
    { $match: { eventId: { $in: eventIds } } },
    { $group: { _id: '$eventId', saveCount: { $sum: 1 } } },
  ]);

  const saveMap = new Map(saves.map((item) => [String(item._id), item.saveCount]));

  return events
    .map((event) => {
      const saveCount = saveMap.get(String(event._id)) || 0;
      const shareCount = event.shareCount || 0;
      const trendingScore = calculateTrendingScore({ ...event, saveCount, shareCount });
      return { ...event, saveCount, shareCount, trendingScore };
    })
    .sort((a, b) => {
      if (b.trendingScore !== a.trendingScore) return b.trendingScore - a.trendingScore;
      return (b.views || 0) - (a.views || 0);
    });
};

export const refreshTrendingCache = async ({ force = false } = {}) => {
  const isStale = Date.now() - trendingCache.lastUpdatedAt >= getRefreshIntervalMs();
  if (!force && trendingCache.events.length && !isStale) return trendingCache.events;
  if (trendingCache.refreshPromise) return trendingCache.refreshPromise;

  trendingCache.refreshPromise = computeTrendingEvents()
    .then((events) => {
      trendingCache.events = events;
      trendingCache.lastUpdatedAt = Date.now();
      return events;
    })
    .catch((error) => {
      if (!trendingCache.events.length) throw error;
      return trendingCache.events;
    })
    .finally(() => {
      trendingCache.refreshPromise = null;
    });

  return trendingCache.refreshPromise;
};

export const getCachedTrendingEvents = async (limit = DEFAULT_LIMIT) => {
  const events = await refreshTrendingCache();
  return events.slice(0, normalizeLimit(limit));
};

export const invalidateTrendingCache = () => {
  trendingCache.lastUpdatedAt = 0;
};

export const startTrendingRefreshScheduler = () => {
  if (trendingCache.refreshTimer) return;

  const interval = getRefreshIntervalMs();
  trendingCache.refreshTimer = setInterval(() => {
    refreshTrendingCache({ force: true }).catch((error) => {
      console.error('[TrendingScheduler] refresh failed:', error.message);
    });
  }, interval);

  if (typeof trendingCache.refreshTimer.unref === 'function') {
    trendingCache.refreshTimer.unref();
  }

  refreshTrendingCache({ force: true }).catch((error) => {
    console.error('[TrendingScheduler] warmup failed:', error.message);
  });
};
