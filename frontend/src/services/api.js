// src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
});

// Attach JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;

    // 🔑 THE FIX: Skip refresh flow entirely for mock tokens
    const token = localStorage.getItem('token');
    const isMockToken = token?.startsWith('mock-jwt-token-');

    if (status === 401 && !originalRequest._retry && !isMockToken) {
      originalRequest._retry = true;
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        const response = await axios.post(`${API_BASE_URL}/auth/refresh`, { refreshToken });
        const newToken = response.data?.data?.accessToken;
        if (!newToken) throw new Error('Refresh returned no token');

        localStorage.setItem('token', newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        localStorage.clear();
        if (!window.location.pathname.startsWith('/login')) {
          window.dispatchEvent(new Event('auth:logout'));
        }
      }
    }

    // For mock tokens: just reject, don't redirect
    return Promise.reject(error);
  }
);

export default api;