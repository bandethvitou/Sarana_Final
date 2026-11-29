// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const FALLBACK_USERS = {
  director: { username: 'director@nis.edu', password: 'director123', role: 'director', name: 'Mr. B. Soth' },
  'top-manager': { username: 'topmanager@nis.edu', password: 'topmanager123', role: 'top-manager', name: 'Mr. T. Manager' },
  manager: { username: 'manager@nis.edu', password: 'manager123', role: 'manager', name: 'Ms. M. Ly' },
  reception: { username: 'reception@nis.edu', password: 'reception123', role: 'reception', name: 'Mrs. R. Eception' },
  teacher: { username: 'teacher@nis.edu', password: 'teacher123', role: 'teacher', name: 'Ms. Anna' },
  parent: { username: 'parent@nis.edu', password: 'parent123', role: 'parent', name: 'Mrs. P. Arent' },
  student: { username: 'student@nis.edu', password: 'student123', role: 'student', name: 'Mr. S. Tudent' },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try { setUser(JSON.parse(storedUser)); } catch (e) {}
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    const foundUser = Object.values(FALLBACK_USERS).find(
      u => u.username.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (foundUser) {
      localStorage.setItem('user', JSON.stringify(foundUser));
      localStorage.setItem('token', 'mock-jwt-token-fallback');
      setUser(foundUser);
      return { success: true, user: foundUser };
    }

    return { success: false, error: 'Invalid email or password' };
  };

  // ✅ CORRECT LOGOUT: Clears storage and state. React handles the redirect.
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null); // This instantly triggers the ProtectedRoute to redirect to /login
  };

  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);