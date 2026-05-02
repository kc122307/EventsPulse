import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useEvents } from '../hooks/useEvents';
import { useGeolocation } from '../hooks/useGeolocation';
import MapView from '../components/MapView';
import EventCard from '../components/EventCard';
import SearchBar from '../components/SearchBar';
import { categoryColors } from '../utils/categoryColors';
import { LucideFilter, LucideMap, LucideList, LucideNavigation, LucideX, LucideChevronLeft, LucideChevronRight } from 'lucide-react';

const Discover = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('split'); // 'split', 'map', 'list'

  const { lat, lng, requestLocation, loading: geoLoading } = useGeolocation();

  const filters = {
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    city: searchParams.get('city') || '',
    isOnline: searchParams.get('isOnline') === 'true',
    lat: searchParams.get('useLocation') === 'true' ? lat : null,
    lng: searchParams.get('useLocation') === 'true' ? lng : null,
    radius: searchParams.get('radius') || null,
    page: searchParams.get('page') || 1,
    limit: searchParams.get('useLocation') === 'true' ? 10 : 12,
    sort: searchParams.get('useLocation') === 'true' ? 'distance' : '',
    dateFilter: searchParams.get('dateFilter') || ''
  };

  const { events, total, loading } = useEvents(filters);

  const updateFilters = (newFilters) => {
    const nextParams = new URLSearchParams(searchParams);
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value === null || value === '' || value === false) {
        nextParams.delete(key);
      } else {
        nextParams.set(key, value);
      }
    });
    setSearchParams(nextParams);
  };

  return (
    <div className="h-[calc(100vh-73px)] flex flex-col overflow-hidden bg-dark-950">
      {/* Mobile Header / Filters Toggle */}
      <div className="lg:hidden flex items-center justify-between p-4 bg-dark-900 border-b border-white/5">
        <button 
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 text-sm font-bold text-gray-400"
        >
          <LucideFilter size={18} /> Filters
        </button>
        <div className="flex bg-dark-800 rounded-lg p-1 border border-white/5">
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500'}`}
          >
            <LucideList size={18} />
          </button>
          <button 
            onClick={() => setViewMode('map')}
            className={`p-2 rounded-md ${viewMode === 'map' ? 'bg-accent-purple text-white shadow-lg' : 'text-gray-500'}`}
          >
            <LucideMap size={18} />
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar (Event List) on the left */}
        <aside className={`w-full lg:w-1/2 flex flex-col border-r border-white/5 bg-dark-900/50 backdrop-blur-3xl z-40 transition-transform duration-300 fixed inset-y-0 left-0 lg:relative overflow-y-auto scroll-smooth order-1 ${
          showFilters || viewMode === 'list' ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}>
          {/* Sidebar Header */}
          <div className="p-6 border-b border-white/5 space-y-6">
            <div className="flex items-center justify-between lg:hidden mb-4">
              <span className="text-xl font-black">Filters</span>
              <button onClick={() => setShowFilters(false)} className="p-2 bg-white/5 rounded-full">
                <LucideX size={20} />
              </button>
            </div>
            
            <SearchBar 
              initialQuery={filters.search} 
              onSearch={(val) => updateFilters({ search: val, page: 1 })}
            />

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Categories</span>
                {filters.category && (
                  <button onClick={() => updateFilters({ category: '' })} className="text-[10px] text-accent-purple font-bold">Clear</button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.keys(categoryColors).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => updateFilters({ category: filters.category === cat ? '' : cat, page: 1 })}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                      filters.category === cat 
                        ? 'bg-accent-purple border-accent-purple text-white shadow-lg shadow-purple-500/20' 
                        : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">City</label>
                <input 
                  type="text" 
                  value={filters.city}
                  onChange={(e) => updateFilters({ city: e.target.value, page: 1 })}
                  placeholder="e.g. Mumbai"
                  className="w-full bg-dark-800 border border-white/5 rounded-xl px-3 py-2 text-sm outline-none focus:border-accent-purple/50"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Online Only</label>
                <button
                  onClick={() => updateFilters({ isOnline: !filters.isOnline, page: 1 })}
                  className={`w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm font-bold border transition-all ${
                    filters.isOnline 
                      ? 'bg-accent-blue/20 border-accent-blue text-accent-blue' 
                      : 'bg-white/5 border-white/5 text-gray-500'
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${filters.isOnline ? 'bg-accent-blue animate-pulse' : 'bg-gray-600'}`}></div>
                  Online
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">When</label>
                {filters.dateFilter && (
                  <button onClick={() => updateFilters({ dateFilter: '' })} className="text-[10px] text-accent-purple font-bold">Clear</button>
                )}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'today', label: 'Today' },
                  { id: 'tomorrow', label: 'Tomorrow' },
                  { id: 'this-week', label: 'This Week' },
                  { id: 'weekend', label: 'Weekend' }
                ].map((d) => (
                  <button
                    key={d.id}
                    onClick={() => updateFilters({ dateFilter: filters.dateFilter === d.id ? '' : d.id, page: 1 })}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                      filters.dateFilter === d.id 
                        ? 'bg-accent-purple border-accent-purple text-white shadow-lg shadow-purple-500/20' 
                        : 'bg-white/5 border-white/5 text-gray-500 hover:border-white/20'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    if (searchParams.get('useLocation') === 'true') {
                      updateFilters({ useLocation: null });
                    } else {
                      requestLocation();
                      updateFilters({ useLocation: 'true' });
                    }
                  }}
                  className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold transition-all ${
                    searchParams.get('useLocation') === 'true'
                      ? 'bg-accent-cyan text-white shadow-lg shadow-cyan-500/20'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <LucideNavigation size={14} className={geoLoading ? 'animate-spin' : ''} />
                  {searchParams.get('useLocation') === 'true' ? 'Location Active' : 'Use My Location'}
                </button>
              </div>
            </div>

          {/* Sidebar Content */}
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-black text-gray-500 text-xs uppercase tracking-widest">
                {loading ? 'Searching...' : `Found ${total} Events`}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {loading ? (
                [1, 2, 3, 4].map(i => <div key={i} className="h-44 bg-white/5 rounded-2xl animate-pulse"></div>)
              ) : events.length === 0 ? (
                <div className="text-center py-20 opacity-40 italic">
                  No events found matching your filters.
                </div>
              ) : (
                events.map(event => (
                  <EventCard 
                    key={event._id} 
                    event={event} 
                    isSelected={selectedEventId === event._id}
                    onSelect={(id) => {
                      setSelectedEventId(id);
                      if (window.innerWidth < 1024) setViewMode('map');
                    }}
                  />
                ))
              )}
            </div>

            {/* Pagination */}
            {total > 12 && (
              <div className="flex items-center justify-center gap-6 mt-12 pb-12">
                <button 
                  disabled={filters.page <= 1}
                  onClick={() => updateFilters({ page: Number(filters.page) - 1 })}
                  className="p-3 glass-card border-white/5 text-gray-400 disabled:opacity-20 transition-all hover:bg-white/10 active:scale-95"
                >
                  <LucideChevronLeft size={20} />
                </button>
                <div className="text-xs font-black tracking-widest">
                  PAGE <span className="text-accent-purple">{filters.page}</span> OF {Math.ceil(total / 12)}
                </div>
                <button 
                  disabled={filters.page >= Math.ceil(total / 12)}
                  onClick={() => updateFilters({ page: Number(filters.page) + 1 })}
                  className="p-3 glass-card border-white/5 text-gray-400 disabled:opacity-20 transition-all hover:bg-white/10 active:scale-95"
                >
                  <LucideChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        </aside>

        {/* Map Side on the right */}
        <main className={`flex-1 transition-all duration-300 relative order-2 ${
          viewMode === 'list' && window.innerWidth < 1024 ? 'hidden' : 'block'
        }`}>
          <MapView 
            events={events} 
            selectedEventId={selectedEventId}
            onMarkerClick={(id) => {
              setSelectedEventId(id);
              const card = document.querySelector(`[onClick*="${id}"]`);
              if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            userLocation={lat && lng ? { lat, lng } : null}
          />

          {/* Floating Toggle on Map for Mobile */}
          {window.innerWidth < 1024 && viewMode === 'map' && (
            <button
              onClick={() => setViewMode('list')}
              className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-2 bg-accent-purple text-white px-6 py-3 rounded-full font-black shadow-2xl transition-all active:scale-95"
            >
              <LucideList size={20} /> Show List
            </button>
          )}
        </main>
      </div>
    </div>
  );
};

export default Discover;
