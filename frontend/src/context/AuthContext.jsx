// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext();

// Backend role (from JWT / login response) -> frontend route role
const ROLE_MAP = {
  ROLE_DIRECTOR: 'director',
  ROLE_TOP_MANAGER: 'top-manager',
  ROLE_MANAGER: 'manager',
  ROLE_RECEPTIONIST: 'reception',
  ROLE_TEACHER: 'teacher',
  ROLE_STUDENT: 'student',
  ROLE_PARENT: 'parent',
};

const toFrontendRole = (roles = []) => {
  for (const r of roles) {
    const key = r?.startsWith('ROLE_') ? r : `ROLE_${r}`;
    if (ROLE_MAP[key]) return ROLE_MAP[key];
  }
  return null;
};

const clearSession = () => {
  localStorage.removeItem('user');
  localStorage.removeItem('token');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('school_settings');
};

// Read the saved session once, on first render
const loadStoredUser = () => {
  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  // Old sessions from the fake login have a mock token: drop them so the user logs in for real
  if (storedUser && token && !token.startsWith('mock-')) {
    try { return JSON.parse(storedUser); } catch { clearSession(); return null; }
  }
  if (storedUser || token) clearSession();
  return null;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(loadStoredUser);
  const loading = false;

  // api.js fires this when the token is expired and refresh failed
  useEffect(() => {
    const onLogout = () => { clearSession(); setUser(null); };
    window.addEventListener('auth:logout', onLogout);
    return () => window.removeEventListener('auth:logout', onLogout);
  }, []);

  // Save tokens + user from a login/register response ({ accessToken, refreshToken, user })
  const startSession = (res) => {
    const data = res.data?.data;
    if (!res.data?.success || !data?.accessToken) {
      return { success: false, error: res.data?.message || 'Invalid email or password' };
    }

    const info = data.user || {};
    const role = toFrontendRole(info.roles);
    if (!role) {
      return { success: false, error: 'This account has no role in the web app' };
    }

    const loggedInUser = {
      id: info.id,
      username: info.username,
      email: info.email,
      name: info.fullName || info.username,
      role,
      roles: info.roles,
      avatarUrl: info.avatarUrl,
    };

    localStorage.setItem('token', data.accessToken);
    if (data.refreshToken) localStorage.setItem('refreshToken', data.refreshToken);
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
    return { success: true, user: loggedInUser };
  };

  // Calls POST /api/auth/login and stores the real JWT
  const login = async (email, password) => {
    try {
      const res = await api.post('/auth/login', { username: email.trim(), password });
      return startSession(res);
    } catch (err) {
      const status = err.response?.status;
      if (status === 401 || status === 403 || status === 400) {
        return { success: false, error: 'Invalid email or password' };
      }
      if (!err.response) {
        return { success: false, error: 'Cannot reach the server. Is the backend running on port 8081?' };
      }
      return { success: false, error: err.response?.data?.message || 'Login failed' };
    }
  };

  // Sign up: POST /api/auth/register. Backend only accepts role PARENT or STUDENT.
  const register = async ({ firstName, lastName, email, phone, password, role }) => {
    try {
      const res = await api.post('/auth/register', {
        firstName, lastName, email: email.trim(), phone, password, role: role.toUpperCase(),
      });
      return startSession(res);
    } catch (err) {
      if (!err.response) {
        return { success: false, error: 'Cannot reach the server. Is the backend running on port 8081?' };
      }
      const body = err.response.data || {};
      const fieldErrors = body.validationErrors || body.errors;
      const firstFieldError = fieldErrors && typeof fieldErrors === 'object' ? Object.values(fieldErrors)[0] : null;
      return { success: false, error: (typeof firstFieldError === 'string' && firstFieldError) || body.message || 'Sign up failed' };
    }
  };

  const logout = useCallback(() => {
    const refreshToken = localStorage.getItem('refreshToken');
    if (refreshToken) {
      // Best effort: revoke the refresh token on the server
      api.post('/auth/logout', { refreshToken }).catch(() => {});
    }
    clearSession();
    setUser(null);
    window.location.href = '/login';
  }, []);

  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
