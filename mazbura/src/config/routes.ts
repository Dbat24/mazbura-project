/**
 * Application Routes
 * Centralized route definitions to prevent hardcoded strings
 */

export const ROUTES = {
  // Public routes
  LANDING: '/',
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  FORGOT_PASSWORD: '/auth/forgot-password',

  // Protected routes
  DASHBOARD: '/dashboard',
  UPLOAD: '/upload',
  MEETINGS: '/meetings',
  MEETING_DETAIL: (id: string) => `/meetings/${id}`,
  ACTIONS: '/actions',

  // Settings routes
  SETTINGS: '/settings',
  SETTINGS_PROFILE: '/settings/profile',
  SETTINGS_NOTIFICATIONS: '/settings/notifications',
  SETTINGS_LANGUAGE: '/settings/language',
  SETTINGS_PRIVACY: '/settings/privacy',

  // Billing
  BILLING: '/billing',
} as const;

export const SETTINGS_TABS = ['profile', 'notifications', 'language', 'privacy'] as const;
export type SettingsTab = (typeof SETTINGS_TABS)[number];
