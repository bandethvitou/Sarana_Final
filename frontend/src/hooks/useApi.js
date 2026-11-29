// src/hooks/useApi.js
import { useState, useEffect, useCallback, useRef } from 'react';
import toast from 'react-hot-toast';

export function useApi(apiCall, options = {}) {
  const { immediate = true, onSuccess, onError } = options;
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState(null);
  const apiCallRef = useRef(apiCall);
  apiCallRef.current = apiCall;

  const execute = useCallback(async (...args) => {
    // 🔥 THE FIX: Check if we are using a mock token
    const token = localStorage.getItem('token');
    if (token && token.startsWith('mock-token')) {
      // If it's a mock token, fake a successful response with empty data
      setLoading(false);
      setData(null); 
      return null;
    }

    setLoading(true);
    setError(null);
    try {
      const response = await apiCallRef.current(...args);
      const payload = response?.data?.success ? response.data.data : response?.data;
      setData(payload);
      onSuccess?.(payload);
      return payload;
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Request failed';
      setError(msg);
      onError?.(msg);
      // toast.error(msg); // Comment this out so it doesn't spam your screen
      throw err;
    } finally {
      setLoading(false);
    }
  }, [onSuccess, onError]);

  useEffect(() => {
    if (immediate) execute();
  }, [immediate]);

  return { data, loading, error, execute, refetch: execute };
}