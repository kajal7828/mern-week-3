import { createContext, useContext, useState } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('task_user');
    return stored ? JSON.parse(stored) : null;
  });
  const [loading, setLoading] = useState(false);

  const saveSession = (data) => {
    localStorage.setItem('task_token', data.token);
    localStorage.setItem('task_user', JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (credentials) => {
    setLoading(true);
    try { const { data } = await api.post('/auth/login', credentials); saveSession(data); return data; }
    finally { setLoading(false); }
  };

  const register = async (details) => {
    setLoading(true);
    try { const { data } = await api.post('/auth/register', details); saveSession(data); return data; }
    finally { setLoading(false); }
  };

  const logout = () => {
    localStorage.removeItem('task_token');
    localStorage.removeItem('task_user');
    setUser(null);
  };

  const refreshUser = (nextUser) => {
    localStorage.setItem('task_user', JSON.stringify(nextUser));
    setUser(nextUser);
  };

  return <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
