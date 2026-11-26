/**
 * API Client with Axios
 * Handles requests, error handling, and auth token injection
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import { authStore } from '@/store/authStore';
import { ROUTES } from '@/config/routes';

// API Client instance
export const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Upload Client instance (for file uploads)
export const uploadClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
});

// Request interceptor to inject auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = authStore.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

uploadClient.interceptors.request.use(
  (config) => {
    const token = authStore.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle auth errors
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect to login
      authStore.clear();
      window.location.href = ROUTES.LOGIN;
    }
    return Promise.reject(error);
  }
);

uploadClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      authStore.clear();
      window.location.href = ROUTES.LOGIN;
    }
    return Promise.reject(error);
  }
);

// Helper to handle errors
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    return error.response?.data?.error || error.message;
  }
  return 'An unexpected error occurred';
}
