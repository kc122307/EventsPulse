import { useState, useEffect, useRef } from 'react';
import { LucideSearch, LucideMapPin, LucideX, LucideLoader2 } from 'lucide-react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ initialQuery = '', onSearch }) => {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setIsLoading(true);
      try {
        const { data } = await api.get(`/events/search/suggestions?q=${query}`);
        setSuggestions(data);
      } catch (error) {
        console.error('Failed to fetch suggestions', error);
      } finally {
        setIsLoading(false);
      }
    };

    const timeoutId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timeoutId);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    if (onSearch) {
      onSearch(query);
    } else {
      navigate(`/discover?search=${query}`);
    }
    setShowDropdown(false);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto" ref={dropdownRef}>
      <form onSubmit={handleSearch} className="relative group">
        <div className="absolute inset-0 bg-accent-purple/20 blur-xl group-focus-within:bg-accent-purple/30 transition-all rounded-full opacity-0 group-focus-within:opacity-100"></div>
        <div className="relative flex items-center bg-dark-800/80 backdrop-blur-xl border border-white/10 group-focus-within:border-accent-purple/50 rounded-2xl px-5 py-4 transition-all overflow-hidden shadow-2xl">
          <LucideSearch className="text-gray-400 group-focus-within:text-accent-purple transition-colors mr-4" size={20} />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            placeholder="Search events, cities, or categories..."
            className="w-full bg-transparent border-none outline-none text-white text-base placeholder:text-gray-500 font-medium"
          />
          {query && (
            <button 
              type="button" 
              onClick={() => { setQuery(''); setSuggestions([]); }}
              className="p-1 hover:bg-white/5 rounded-full transition-colors ml-2"
            >
              <LucideX size={18} className="text-gray-500" />
            </button>
          )}
          {isLoading && <LucideLoader2 size={18} className="animate-spin text-accent-purple ml-2" />}
          <button 
            type="submit"
            className="ml-4 bg-accent-purple hover:bg-accent-purple/90 text-white font-bold py-2 px-6 rounded-xl transition-all shadow-lg shadow-purple-500/20 active:scale-95 text-sm"
          >
            Find
          </button>
        </div>
      </form>

      {showDropdown && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-3 glass-card bg-dark-800/95 border-white/10 shadow-2xl z-[100] overflow-hidden animate-slide-up">
          <div className="py-2">
            {suggestions.map((item) => (
              <button
                key={item._id}
                onClick={() => {
                  setQuery(item.title);
                  setShowDropdown(false);
                  navigate(`/events/${item._id}`);
                }}
                className="w-full flex items-center gap-4 px-5 py-3 hover:bg-white/5 transition-colors text-left group"
              >
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-accent-purple group-hover:bg-accent-purple group-hover:text-white transition-all">
                  <LucideMapPin size={18} />
                </div>
                <div>
                  <p className="font-bold text-white leading-tight group-hover:text-accent-purple-light transition-colors">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.city}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
