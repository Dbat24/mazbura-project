/**
 * API Endpoints Configuration
 * Centralized API endpoint definitions
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    SIGNUP: `${API_BASE_URL}/auth/signup`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    LOGOUT: `${API_BASE_URL}/auth/logout`,
    REFRESH: `${API_BASE_URL}/auth/refresh`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: `${API_BASE_URL}/auth/reset-password`,
    CHANGE_PW: `${API_BASE_URL}/auth/change-password`,
    VERIFY_EMAIL: `${API_BASE_URL}/auth/verify-email`,
    GOOGLE_OAUTH: `${API_BASE_URL}/auth/google`,
  },

  // User
  USER: {
    PROFILE: `${API_BASE_URL}/user/profile`,
    AVATAR: `${API_BASE_URL}/user/avatar`,
    PREFERENCES: `${API_BASE_URL}/user/preferences`,
    EXPORT: `${API_BASE_URL}/user/export`,
    DELETE_ALL: `${API_BASE_URL}/user/delete-all`,
  },

  // Meetings
  MEETINGS: {
    LIST: `${API_BASE_URL}/meetings`,
    CREATE: `${API_BASE_URL}/meetings`,
    GET: (id: string) => `${API_BASE_URL}/meetings/${id}`,
    DELETE: (id: string) => `${API_BASE_URL}/meetings/${id}`,
    BULK_DELETE: `${API_BASE_URL}/meetings/bulk-delete`,
    UPLOAD: `${API_BASE_URL}/meetings/upload`,
    GET_STATUS: (id: string) => `${API_BASE_URL}/meetings/${id}/status`,
  },

  // Summary & Minutes
  SUMMARY: {
    GET: (id: string) => `${API_BASE_URL}/meetings/${id}/summary`,
    REGENERATE: (id: string) => `${API_BASE_URL}/meetings/${id}/summary/regenerate`,
  },

  MINUTES: {
    GET: (id: string) => `${API_BASE_URL}/meetings/${id}/minutes`,
    DOWNLOAD_PDF: (id: string) => `${API_BASE_URL}/meetings/${id}/minutes/pdf`,
    EMAIL: (id: string) => `${API_BASE_URL}/meetings/${id}/minutes/email`,
  },

  // Actions
  ACTIONS: {
    LIST: `${API_BASE_URL}/actions`,
    GET: (id: string) => `${API_BASE_URL}/actions/${id}`,
    CREATE: `${API_BASE_URL}/actions`,
    UPDATE: (id: string) => `${API_BASE_URL}/actions/${id}`,
    DELETE: (id: string) => `${API_BASE_URL}/actions/${id}`,
    COMPLETE: (id: string) => `${API_BASE_URL}/actions/${id}/complete`,
    BULK_DELETE: `${API_BASE_URL}/actions/bulk-delete`,
    EXPORT: `${API_BASE_URL}/actions/export`,
  },

  // Billing
  BILLING: {
    CURRENT_PLAN: `${API_BASE_URL}/billing/plan`,
    SUBSCRIBE: `${API_BASE_URL}/billing/subscribe`,
    PORTAL: `${API_BASE_URL}/billing/portal`,
    INVOICES: `${API_BASE_URL}/billing/invoices`,
  },
} as const;
