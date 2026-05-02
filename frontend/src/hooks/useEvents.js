import { useState, useEffect, useCallback } from 'react';
import { debounce } from '../utils/debounce';
import api from '../services/api';

export const useEvents = (filters = {}) => {
  const [events, setEvents] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchEvents = useCallback(
    debounce(async (params) => {
      setLoading(true);
      try {
        const { data } = await api.get('/events', { params });
        setEvents(data.events);
        setTotal(data.total);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    fetchEvents(filters);
  }, [JSON.stringify(filters)]);

  return { events, total, loading, error, refetch: () => fetchEvents(filters) };
};
