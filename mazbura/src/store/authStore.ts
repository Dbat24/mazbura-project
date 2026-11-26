/**
 * Authentication Store
 * Manages auth state with localStorage persistence
 */

import { AuthState, User } from '@/types';

const STORAGE_KEY = 'mazbura_token';
const USER_STORAGE_KEY = 'mazbura_user';

export const authStore = {
  // Get token from localStorage
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(STORAGE_KEY);
  },

  // Set token in localStorage
  setToken(token: string): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(STORAGE_KEY, token);
  },

  // Remove token from localStorage
  removeToken(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(STORAGE_KEY);
  },

  // Get user from localStorage
  getUser(): User | null {
    if (typeof window === 'undefined') return null;
    const user = localStorage.getItem(USER_STORAGE_KEY);
    return user ? JSON.parse(user) : null;
  },

  // Set user in localStorage
  setUser(user: User): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
  },

  // Remove user from localStorage
  removeUser(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(USER_STORAGE_KEY);
  },

  // Clear all auth data
  clear(): void {
    this.removeToken();
    this.removeUser();
  },

  // Get initial auth state
  getInitialState(): AuthState {
    const token = this.getToken();
    const user = this.getUser();

    return {
      isAuthenticated: !!token && !!user,
      user: user || null,
      loading: false,
      error: null,
    };
  },
};
