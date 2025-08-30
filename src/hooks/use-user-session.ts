
'use client';

import { useState, useEffect, useCallback } from 'react';

type User = {
  email: string;
  isAdmin: boolean;
};

const USER_SESSION_KEY = 'homefit_user_session';
const ADMIN_EMAIL = 'bablubehera67@gmail.com';

export function useUserSession() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem(USER_SESSION_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user session from localStorage', error);
      localStorage.removeItem(USER_SESSION_KEY);
    } finally {
        setLoading(false);
    }
  }, []);

  const login = useCallback((email: string) => {
    const isAdmin = email === ADMIN_EMAIL;
    const userData = { email, isAdmin };
    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(userData));
      setUser(userData);
      return { success: true, isAdmin };
    } catch (error) {
        console.error('Failed to save user session to localStorage', error);
        return { success: false, isAdmin: false };
    }
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(USER_SESSION_KEY);
      setUser(null);
    } catch (error) {
        console.error('Failed to remove user session from localStorage', error);
    }
  }, []);

  return { user, login, logout, loading, isAdmin: user?.isAdmin ?? false };
}
