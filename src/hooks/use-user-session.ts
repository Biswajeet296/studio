
'use client';

import { useState, useEffect, useCallback } from 'react';
import type { User } from '@/lib/types';
import { format, subDays, isSameDay, parseISO } from 'date-fns';

const USER_SESSION_KEY = 'homefit_user_session';
const ALL_USERS_KEY = 'homefit_users';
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
    const today = new Date();
    const todayStr = format(today, 'yyyy-MM-dd');
    
    // Check existing user data
    const allUsersStr = localStorage.getItem(ALL_USERS_KEY);
    const allUsers: User[] = allUsersStr ? JSON.parse(allUsersStr) : [];
    const existingUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    // If it's a signup (details are provided) and user exists, fail
    if (Object.keys(details || {}).length > 0 && existingUser) {
      return { success: false, user: null, message: "An account with this email already exists." };
    }
    
    // If it's a login and user doesn't exist (and not admin), fail
    if (Object.keys(details || {}).length === 0 && !existingUser && !isAdmin) {
        return { success: false, user: null, message: "No account found with this email. Please sign up." };
    }

    let streak = 1;
    if (existingUser?.lastLogin) {
      try {
        const lastLoginDate = parseISO(existingUser.lastLogin);
        const yesterday = subDays(today, 1);
        
        if (isSameDay(lastLoginDate, today)) {
          streak = existingUser.streak || 1; // Already logged in today, streak doesn't change
        } else if (isSameDay(lastLoginDate, yesterday)) {
          streak = (existingUser.streak || 0) + 1; // Logged in yesterday, increment streak
        } else {
          streak = 1; // Missed a day, reset streak
        }
      } catch (e) {
          console.error("Error parsing lastLogin date, resetting streak", e);
          streak = 1;
      }
    }

    const isSignUp = Object.keys(details || {}).length > 0;

    const userData: User = { 
        ...existingUser,
        email, 
        isAdmin, 
        plan: existingUser?.plan || 'free',
        equipment: ['bodyweight'],
        planStartDate: existingUser?.planStartDate || (isSignUp ? new Date().toISOString() : undefined),
        ...details,
        streak,
        lastLogin: todayStr,
    };
    
    if (isAdmin) {
        userData.plan = 'premium';
    }

    try {
      localStorage.setItem(USER_SESSION_KEY, JSON.stringify(userData));
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
        console.error('Failed to save user session to localStorage', error);
        return { success: false, user: null, message: "An unexpected error occurred." };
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
      
      // Also update master list
      const allUsersStr = localStorage.getItem('homefit_users');
      const allUsers: User[] = allUsersStr ? JSON.parse(allUsersStr) : [];
      const userIndex = allUsers.findIndex(u => u.email === updatedUser.email);
       if (userIndex > -1) {
          allUsers[userIndex] = { ...allUsers[userIndex], ...updatedUser };
          localStorage.setItem('homefit_users', JSON.stringify(allUsers));
      }

      return updatedUser;
    } catch (error) {
      console.error('Failed to update user session in localStorage', error);
      return null;
    }
  }, [user]);

  return { user, login, logout, updateUserSession, loading, isAdmin: user?.isAdmin ?? false };
}
