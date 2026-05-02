import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  MapPin,
  TrendingUp,
  Calendar,
  Clock,
  Star,
  Briefcase,
  Navigation,
  ChevronRight,
  Zap,
  Radio,
  ChevronLeft,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EventCard } from '../components/events/event-card';
import MapView from '../components/MapView';
import { useGeolocation } from '../hooks/useGeolocation';
import { categoryColors } from '../utils/categoryColors';
import api from '../services/api';

const CAREER_CATEGORIES = ['Tech', 'Business', 'Networking', 'Education'];
// Radius options removed as per user request to simplify discovery

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

const toDate = (value) => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
};

const uniqueEvents = (events = []) => {
  const seen = new Set();
  return events.filter((event) => {
    if (!event?._id || seen.has(event._id)) return false;
    seen.add(event._id);
    return true;
  });
};

const haversineDistance = (lat1, lon1, lat2, lon2) => {
  if ([lat1, lon1, lat2, lon2].some((v) => v == null)) return Infinity;
  const R = 6371;
  const dLat = (Number(lat2) - Number(lat1)) * (Math.PI / 180);
  const dLon = (Number(lon2) - Number(lon1)) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(Number(lat1) * (Math.PI / 180)) *
      Math.cos(Number(lat2) * (Math.PI / 180)) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

const getCategoryWeights = (events = []) =>
  events.reduce((acc, event) => {
    if (!event?.category) return acc;
    acc[event.category] = (acc[event.category] || 0) + 1;
    return acc;
  }, {});

const buildPopularCategories = (events = []) =>
  Object.entries(getCategoryWeights(events))
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({
      name,
      count,
      ...(categoryColors[name] || categoryColors.Other),
    }));

const scoreRecommendedEvent = (event, categoryWeights, lat, lng) => {
  const now = new Date();
  const eventDate = toDate(event.date);
  const daysAway = Math.max(0, (eventDate - now) / (1000 * 60 * 60 * 24));
  const recencyBoost = Math.max(0, 6 - Math.min(daysAway, 6));
  const categoryBoost = (categoryWeights[event.category] || 0) * 6;
  const viewsBoost = Math.min((event.views || 0) / 40, 6);
  let distanceBoost = 0;

  if (lat && lng) {
    const km = haversineDistance(lat, lng, event.latitude, event.longitude);
    if (Number.isFinite(km)) {
      distanceBoost = Math.max(0, 8 - km / 12);
    }
  }

  return recencyBoost + categoryBoost + viewsBoost + distanceBoost;
};

const Events = () => {
  const { lat, lng, requestLocation } = useGeolocation();
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [activeWhen, setActiveWhen] = useState('today');
  const [selectedMapEventId, setSelectedMapEventId] = useState(null);
  const [sections, setSections] = useState({
    recommended: [],
    nearby: [],
    trending: [],
    interests: [],
    newest: [],
    today: [],
    tomorrow: [],
    weekend: [],
    popularCategories: [],
    mapEvents: [],
    featured: [],
    career: [],
  });
  const [heroEvents, setHeroEvents] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    requestLocation();
  }, []);

  useEffect(() => {
    let cancelled = false;

    const fetchEventSections = async () => {
      setLoading(true);
      setPageError('');

      try {
        const requests = [
          api.get('/events', { params: { limit: 160 } }),
          api.get('/events/trending'),
          api.get('/events/featured'),
          api.get('/events', { params: { sort: 'newest', limit: 12 } }),
          api.get('/events', { params: { dateFilter: 'today', limit: 10 } }),
          api.get('/events', { params: { dateFilter: 'tomorrow', limit: 10 } }),
          api.get('/events', { params: { dateFilter: 'weekend', limit: 10 } }),
          api.get('/bookmarks').catch(() => ({ data: [] })),
        ];

        if (lat && lng) {
          requests.push(
            api.get('/events', {
              params: { lat, lng, sort: 'distance', limit: 10 },
            })
          );
        }

        const [
          allRes,
          trendingRes,
          featuredRes,
          newestRes,
          todayRes,
          tomorrowRes,
          weekendRes,
          bookmarkRes,
          nearbyRes,
        ] = await Promise.all(requests);

        if (cancelled) return;

        const today = startOfToday();
        const allEvents = Array.isArray(allRes.data?.events) ? allRes.data.events : [];
        const upcomingEvents = uniqueEvents(allEvents.filter((event) => toDate(event.date) >= today));
        const trendingEvents = uniqueEvents(Array.isArray(trendingRes.data) ? trendingRes.data : []);
        const featuredEvents = uniqueEvents(Array.isArray(featuredRes.data) ? featuredRes.data : []);
        const newestEvents = uniqueEvents(Array.isArray(newestRes.data?.events) ? newestRes.data.events : []);
        const todayEvents = uniqueEvents(Array.isArray(todayRes.data?.events) ? todayRes.data.events : []);
        const tomorrowEvents = uniqueEvents(
          Array.isArray(tomorrowRes.data?.events) ? tomorrowRes.data.events : []
        );
        const weekendEvents = uniqueEvents(Array.isArray(weekendRes.data?.events) ? weekendRes.data.events : []);
        const bookmarkedEvents = Array.isArray(bookmarkRes.data) ? bookmarkRes.data : [];
        const categoryWeights = getCategoryWeights(bookmarkedEvents);
        const interestCategories = Object.keys(categoryWeights);

        const nearbyRaw = lat && lng ? uniqueEvents(nearbyRes?.data?.events || []) : [];
        const nearbyTopTen = uniqueEvents(
          (nearbyRaw.length ? nearbyRaw : upcomingEvents).slice(0, 10)
        );

        const localTrending = lat && lng && nearbyRaw.length
          ? uniqueEvents([...nearbyRaw].sort((a, b) => (b.views || 0) - (a.views || 0)))
          : trendingEvents;

        const interests = interestCategories.length
          ? uniqueEvents(
              upcomingEvents
                .filter((event) => interestCategories.includes(event.category))
                .sort((a, b) => (b.views || 0) - (a.views || 0))
            )
          : localTrending;

        const recommended = uniqueEvents(
          upcomingEvents
            .map((event) => ({
              event,
              score: scoreRecommendedEvent(event, categoryWeights, lat, lng),
            }))
            .sort((a, b) => b.score - a.score)
            .map((item) => item.event)
        ).slice(0, 10);

        const careerEvents = uniqueEvents(
          upcomingEvents
            .filter((event) => CAREER_CATEGORIES.includes(event.category))
            .sort((a, b) => toDate(a.date) - toDate(b.date))
        ).slice(0, 10);

        const mapEvents = uniqueEvents(
          nearbyRaw.length ? nearbyRaw : recommended.length ? recommended : upcomingEvents
        ).slice(0, 30);

        const firstMapEventId = mapEvents[0]?._id || null;

        setSections({
          recommended,
          nearby: nearbyTopTen,
          trending: localTrending.slice(0, 10),
          interests: interests.slice(0, 10),
          newest: newestEvents.slice(0, 10),
          today: todayEvents.slice(0, 10),
          tomorrow: tomorrowEvents.slice(0, 10),
          weekend: weekendEvents.slice(0, 10),
          popularCategories: buildPopularCategories(upcomingEvents),
          mapEvents,
          featured: featuredEvents.slice(0, 10),
          career: careerEvents,
        });

        setSelectedMapEventId((current) => current || firstMapEventId);

        // Pick 3 random unique events for hero spotlight
        if (recommended.length > 0) {
          const shuffled = [...recommended].sort(() => 0.5 - Math.random());
          setHeroEvents(shuffled.slice(0, 3));
        }
      } catch (error) {
        if (cancelled) return;
        setPageError(error.response?.data?.message || 'Failed to load event sections.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchEventSections();
    return () => {
      cancelled = true;
    };
  }, [lat, lng]);

  const activeWhenEvents = useMemo(() => {
    if (activeWhen === 'tomorrow') return sections.tomorrow;
    if (activeWhen === 'weekend') return sections.weekend;
    return sections.today;
  }, [activeWhen, sections.today, sections.tomorrow, sections.weekend]);
  
  const nextHero = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % heroEvents.length);
  };

  const prevHero = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + heroEvents.length) % heroEvents.length);
  };

  const SectionHeader = ({ icon: Icon, title, subtitle, linkTo = '/discover', linkLabel = 'Open Discover' }) => (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3 text-accent-purple">
          <Icon size={18} />
          <span className="text-[10px] font-black uppercase tracking-[0.35em]">{subtitle}</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black italic tracking-tighter font-heading uppercase">{title}</h2>
      </div>
      <Link
        to={linkTo}
        className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-all"
      >
        {linkLabel}
        <ChevronRight size={14} />
      </Link>
    </div>
  );

  const renderGrid = (events, emptyText) => {
    if (loading) {
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-[330px] rounded-3xl bg-white/5 animate-pulse border border-white/5" />
          ))}
        </div>
      );
    }

    if (!events.length) {
      return (
        <div className="glass-card p-10 border border-white/5 text-center text-sm font-medium text-white/45">
          {emptyText}
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6">
        {events.map((event, idx) => (
          <EventCard key={event._id} event={event} index={idx} />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen py-12 pb-40 px-6 md:px-12 relative font-sans">
      <div className="mesh-overlay opacity-25 fixed inset-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10 pt-16">
        {pageError && (
          <header className="mb-10">
            <div className="glass-card p-4 border border-red-500/20 text-red-300 text-sm">
              {pageError}
            </div>
          </header>
        )}

        {heroEvents.length > 0 && !loading && (
          <section className="relative w-full py-4 flex justify-center group/carousel">
            <div className="relative w-[100%] md:w-[85%] h-[400px] md:h-[500px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={heroEvents[activeIndex]?._id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <Link 
                    to={`/events/${heroEvents[activeIndex]?._id}`}
                    className="relative block w-full h-full rounded-[2.5rem] overflow-hidden group border border-white/10 hover:border-accent-purple/50 transition-all duration-700 hover:shadow-[0_0_80px_-20px_rgba(168,85,247,0.3)]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/40 to-transparent z-10" />
                    <img 
                      src={heroEvents[activeIndex]?.image || '/placeholder-event.jpg'} 
                      alt={heroEvents[activeIndex]?.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="px-4 py-1 rounded-full bg-accent-purple text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-purple-500/20">
                          Recommended Elite
                        </span>
                        <span className="px-4 py-1 rounded-full bg-white/10 backdrop-blur-md text-white/70 text-[10px] font-bold uppercase tracking-widest border border-white/5">
                          {heroEvents[activeIndex]?.category}
                        </span>
                      </div>
                      
                      <h2 className="text-4xl md:text-6xl font-black font-heading italic tracking-tighter uppercase leading-tight md:max-w-3xl">
                        {heroEvents[activeIndex]?.title}
                      </h2>
                      
                      <div className="flex flex-wrap items-center gap-6 text-white/60 text-xs font-medium">
                        <div className="flex items-center gap-2">
                          <Calendar size={14} className="text-accent-purple" />
                          {new Date(heroEvents[activeIndex]?.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={14} className="text-accent-purple" />
                          {heroEvents[activeIndex]?.city}
                        </div>
                        <div className="flex items-center gap-2 text-accent-cyan font-bold">
                          <Sparkles size={14} />
                          {heroEvents[activeIndex]?.views || 0} People Interested
                        </div>
                      </div>

                      <div className="pt-4">
                        <span className="inline-flex items-center gap-3 px-8 py-4 bg-white text-dark-900 rounded-2xl font-black uppercase text-xs tracking-widest group-hover:bg-accent-purple group-hover:text-white transition-all shadow-xl active:scale-95">
                          Explore Event Details
                          <ChevronRight size={16} />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button 
                onClick={prevHero}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-dark-950/40 backdrop-blur-xl border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-accent-purple hover:border-accent-purple shadow-xl"
              >
                <ChevronLeft size={24} />
              </button>
              <button 
                onClick={nextHero}
                className="absolute right-6 top-1/2 -translate-y-1/2 z-30 p-4 rounded-full bg-dark-950/40 backdrop-blur-xl border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-all hover:bg-accent-purple hover:border-accent-purple shadow-xl"
              >
                <ChevronRight size={24} />
              </button>

              {/* Pagination Dots */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
                {heroEvents.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      setActiveIndex(i);
                    }}
                    className={`h-1.5 transition-all duration-500 rounded-full ${
                      activeIndex === i ? 'w-8 bg-accent-purple' : 'w-2 bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="space-y-8">
          <SectionHeader
            icon={Sparkles}
            title="Recommended for You"
            subtitle="personal ranking by interests + engagement"
            linkLabel="See all events"
          />
          {renderGrid(sections.recommended, 'No recommended events right now.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={MapPin}
            title="Nearby Top 10 Events"
            subtitle="closest events around your current location"
            linkLabel="Refine location filters"
          />
          {(!lat || !lng) && (
            <div className="glass-card p-4 border border-white/10 text-sm text-white/60 inline-flex items-center gap-3">
              <Navigation size={14} />
              Location is not active yet. Enable location for true nearby ranking.
              <button onClick={requestLocation} className="text-accent-cyan font-bold ml-1">
                Enable now
              </button>
            </div>
          )}
          {renderGrid(sections.nearby, 'No nearby events found for the selected radius.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={TrendingUp}
            title="Trending Now"
            subtitle="events blowing up from clicks and saves"
            linkLabel="Refresh trend feed"
          />
          <p className="text-xs text-white/40 -mt-3">This feed is designed to rotate frequently so users feel fresh urgency.</p>
          {renderGrid(sections.trending, 'No trending events available at the moment.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Sparkles}
            title="Based on Your Interests"
            subtitle="personalized using your past saves"
            linkLabel="Open bookmarks"
            linkTo="/bookmarks"
          />
          {renderGrid(sections.interests, 'Save a few events to unlock stronger personalization.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Zap}
            title="Newly Added Events"
            subtitle="latest drops from organizers"
            linkLabel="Explore newest in discover"
          />
          {renderGrid(sections.newest, 'No newly added events yet.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Clock}
            title="Happening Today / Tomorrow / Weekend"
            subtitle="quick planning section"
            linkLabel="Use date filters"
          />
          <div className="flex flex-wrap gap-3">
            {[
              { id: 'today', label: 'Today', icon: Calendar },
              { id: 'tomorrow', label: 'Tomorrow', icon: Calendar },
              { id: 'weekend', label: 'Weekend', icon: Clock },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveWhen(tab.id)}
                className={`px-5 py-2 rounded-xl text-xs font-black uppercase tracking-widest border transition-all inline-flex items-center gap-2 ${
                  activeWhen === tab.id
                    ? 'bg-accent-purple border-accent-purple text-white shadow-lg shadow-purple-500/20'
                    : 'bg-white/5 border-white/10 text-white/50 hover:text-white'
                }`}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
          {renderGrid(activeWhenEvents, 'No events in this time bucket right now.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Star}
            title="Popular Categories"
            subtitle="jump into your favorite event types"
            linkLabel="Browse all in discover"
          />
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-28 rounded-2xl bg-white/5 animate-pulse border border-white/5" />
              ))}
            </div>
          ) : sections.popularCategories.length ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {sections.popularCategories.map((category) => (
                <Link
                  key={category.name}
                  to={`/discover?category=${encodeURIComponent(category.name)}`}
                  className="glass-card p-4 border border-white/10 hover:border-accent-purple/40 transition-all group"
                >
                  <div className="text-2xl mb-2">{category.icon}</div>
                  <h3 className="font-black text-sm uppercase tracking-wide group-hover:text-accent-purple transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-white/45 mt-1">{category.count} active events</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="glass-card p-8 border border-white/5 text-center text-sm text-white/45">
              No category data available yet.
            </div>
          )}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={MapPin}
            title="Explore by Map (OpenStreetMap)"
            subtitle="visual event discovery + distance control"
            linkLabel="Open full map discover"
          />
          <div className="flex flex-wrap gap-3 items-center">
            {lat && lng ? (
              <span className="text-[10px] font-black uppercase tracking-widest text-accent-cyan bg-accent-cyan/10 px-4 py-2 rounded-xl border border-accent-cyan/20">
                Live location active • Analyzing proximity
              </span>
            ) : (
              <button 
                onClick={requestLocation} 
                className="text-xs font-black uppercase tracking-widest bg-white/5 border border-white/10 text-accent-cyan px-4 py-2 rounded-xl hover:bg-white/10 transition-all"
              >
                Enable location for nearby discovery
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6">
            <div className="h-[520px] glass-card border border-white/10 p-2">
              <MapView
                events={sections.mapEvents}
                selectedEventId={selectedMapEventId}
                onMarkerClick={setSelectedMapEventId}
                userLocation={lat && lng ? { lat, lng } : null}
              />
            </div>
            <div className="glass-card border border-white/10 p-4 max-h-[520px] overflow-y-auto space-y-3">
              {sections.mapEvents.slice(0, 10).map((event) => {
                const distance = lat && lng
                  ? haversineDistance(lat, lng, event.latitude, event.longitude)
                  : null;
                const isSelected = selectedMapEventId === event._id;
                return (
                  <button
                    key={event._id}
                    onClick={() => setSelectedMapEventId(event._id)}
                    className={`w-full text-left rounded-2xl p-4 border transition-all ${
                      isSelected
                        ? 'border-accent-purple bg-accent-purple/10'
                        : 'border-white/10 bg-white/[0.02] hover:border-white/30'
                    }`}
                  >
                    <p className="font-bold text-sm line-clamp-1">{event.title}</p>
                    <p className="text-xs text-white/50 mt-1">
                      {event.city}
                      {distance != null && Number.isFinite(distance) ? ` • ${distance.toFixed(1)} km away` : ''}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Star}
            title="Editor’s Picks / Featured"
            subtitle="manually curated high-quality events"
            linkLabel="See featured details"
          />
          {renderGrid(sections.featured, 'No featured picks available right now.')}
        </section>

        <section className="space-y-8">
          <SectionHeader
            icon={Briefcase}
            title="Career & Networking Events"
            subtitle="hackathons, meetups, internships, pro circles"
            linkLabel="Open business + tech filters"
            linkTo="/discover?category=Networking"
          />
          {renderGrid(sections.career, 'No career/networking events found yet.')}
        </section>

        <section className="glass-card p-8 md:p-10 border border-dashed border-white/15 bg-white/[0.02]">
          <div className="flex items-center gap-3 text-primary mb-3">
            <Sparkles size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.35em]">Future Feature</span>
          </div>
          <h3 className="text-2xl md:text-3xl font-black italic tracking-tighter uppercase font-heading mb-2">
            AI Suggestions
          </h3>
          <p className="text-sm text-white/50 max-w-3xl">
            Next upgrade can add AI-driven recommendations using behavior, location timing, and social affinity signals.
          </p>
        </section>
      </div>
    </div>
  );
};

export default Events;
