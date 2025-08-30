
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { User } from '@/lib/types';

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

  const login = useCallback((email: string, details?: Partial<User>) => {
    const isAdmin = email.toLowerCase() === ADMIN_EMAIL;
    const userData: User = { 
        email, 
        isAdmin, 
        plan: 'free', 
        equipment: ['bodyweight'],
        ...details
    };
    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
        console.error('Failed to save user session to localStorage', error);
        return { success: false, user: null };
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
    if (!user && !(data.email)) return null;

    const currentUser = user || { email: data.email!, isAdmin: data.email === ADMIN_EMAIL, plan: 'free', equipment: ['bodyweight'] };

    const updatedUser: User = { ...currentUser, ...data };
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
