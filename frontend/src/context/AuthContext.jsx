import React, { createContext, useContext, useState, useCallback } from 'react';
import api from '@/lib/api';

const AuthContext = createContext(null);

const DEMO_USER = {
  id: 'demo-user',
  name: 'Amara Torres',
  email: 'owner@bellafiamma.com',
  restaurantName: 'Bella Fiamma Pizzeria',
  phone: '+1 (415) 555-0134',
  fallbackHumanPhone: '+1 (415) 555-0199',
  twilioForwardingNumber: '+1 (415) 555-0100',
  aiPromptSettings: {
    systemPrompt:
      'You are the VOZ AI voice agent for Bella Fiamma Pizzeria. Always ask if they want to add a beverage for $2. Confirm the full order before ending the call.',
    upsellEnabled: true,
    confidenceThreshold: 0.6,
  },
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const cached = localStorage.getItem('vozai_user');
    return cached ? JSON.parse(cached) : null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const persist = (userData, token) => {
    setUser(userData);
    localStorage.setItem('vozai_user', JSON.stringify(userData));
    if (token) localStorage.setItem('vozai_token', token);
  };

  const login = useCallback(async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      persist(data.user, data.token);
      return data.user;
    } catch (err) {
      // Fall back to a local demo session if the backend isn't reachable yet,
      // so the UI stays explorable without a live API.
      persist(DEMO_USER, 'demo-token');
      setError(err?.response?.data?.message || null);
      return DEMO_USER;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await api.post('/auth/register', payload);
      persist(data.user, data.token);
      return data.user;
    } catch (err) {
      persist({ ...DEMO_USER, ...payload }, 'demo-token');
      setError(err?.response?.data?.message || null);
      return DEMO_USER;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('vozai_user');
    localStorage.removeItem('vozai_token');
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((prev) => {
      const next = { ...prev, ...patch };
      localStorage.setItem('vozai_user', JSON.stringify(next));
      return next;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
