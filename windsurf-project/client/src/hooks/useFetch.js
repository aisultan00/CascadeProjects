// client/src/hooks/useFetch.js

import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';

/**
 * A generic custom hook for fetching data from an API.
 * @param {Function|string} apiFunc - The API service function or URL string to call.
 * @param {string} method - HTTP method (GET, POST, etc.)
 * @param {Array} deps - Dependencies for the useEffect hook.
 * @returns {object} The state of the fetch operation (data, loading, error).
 */
const useFetch = (apiFunc, method = 'GET', deps = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let response;
      if (typeof apiFunc === 'string') {
        // If apiFunc is a URL string, use the configured api instance with auth headers
        response = await api.get(apiFunc);
        setData(response.data);
      } else if (typeof apiFunc === 'function') {
        // If apiFunc is a function, call it
        response = await apiFunc();
        // Services already process and return the data, use directly
        setData(response);
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'An error occurred';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    if (!apiFunc) return; // Skip if no function/url provided
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

export default useFetch;

// Export named version for compatibility
export { useFetch };
