
'use client';

import { useState, useEffect, useCallback } from 'react';

export type User = {
  email: string;
  isAdmin: boolean;
  gender?: 'boy' | 'girl';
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
        const parsedUser = JSON.parse(storedUser);
        // Ensure no old subscription data persists
        if (parsedUser.subscription) {
          delete parsedUser.subscription;
          localStorage.setItem(USER_SESSION_KEY, JSON.stringify(parsedUser));
        }
        setUser(parsedUser);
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
    const userData: User = { email, isAdmin };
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

  const updateUserSession = useCallback((data: Partial<User>) => {
    if (!user) return null;

    const updatedUser: User = { ...user, ...data };
    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(updatedUser));
      setUser(updatedUser);
      return updatedUser;
    } catch (error) {
      console.error('Failed to update user session in localStorage', error);
      return null;
    }
  }, [user]);

  return { user, login, logout, updateUserSession, loading, isAdmin: user?.isAdmin ?? false };
}
