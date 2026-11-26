/**
 * Core Type Definitions for MAZBURA
 */

// User & Auth
export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  organisation?: string;
  timezone?: string;
  plan: 'free' | 'solo' | 'team' | 'business';
  created_at: string;
  updated_at: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
  error: string | null;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  auth_method: 'email' | 'google';
}

export interface LoginPayload {
  email: string;
  password: string;
  auth_method: 'email' | 'google';
}

// Meeting
export interface Meeting {
  id: string;
  user_id: string;
  title: string;
  duration_seconds: number;
  input_type: 'audio' | 'video' | 'recording' | 'scanned';
  file_url?: string;
  file_size_mb?: number;
  language: string;
  language_count: number;
  has_translation: boolean;
  status: 'processing' | 'completed' | 'failed';
  created_at: string;
  updated_at: string;
  error_message?: string;
  processing_stage?: ProcessingStage;
}

export type ProcessingStage = 'transcribing' | 'summarizing' | 'extracting_actions' | 'writing_minutes' | 'completed';

export interface MeetingDetail extends Meeting {
  summary?: Summary;
  minutes?: Minutes;
  actions?: Action[];
  attendees?: Attendee[];
  transcript?: TranscriptSegment[];
}

// Summary
export interface Summary {
  id: string;
  meeting_id: string;
  content: string;
  key_topics: string[];
  language_segments?: LanguageSegment[];
  created_at: string;
  updated_at: string;
}

export interface LanguageSegment {
  language: string;
  percentage: number;
  text_sample?: string;
}

// Transcript
export interface TranscriptSegment {
  id: string;
  meeting_id: string;
  speaker: string;
  text: string;
  start_time: number;
  end_time: number;
  language: string;
  is_translated?: boolean;
}

// Minutes
export interface Minutes {
  id: string;
  meeting_id: string;
  content: string;
  format: 'formal' | 'informal' | 'bullet';
  pdf_url?: string;
  created_at: string;
  updated_at: string;
}

// Action
export interface Action {
  id: string;
  meeting_id: string;
  text: string;
  assigned_to?: User;
  due_date?: string;
  completed: boolean;
  completed_at?: string;
  created_at: string;
  updated_at: string;
}

// Attendee
export interface Attendee {
  id: string;
  meeting_id: string;
  name: string;
  email?: string;
  role?: string;
}

// User Preferences
export interface UserPreferences {
  email_summary_after_meeting: boolean;
  email_minutes_after_meeting: boolean;
  browser_push_notifications: boolean;
  email_weekly_action_digest: boolean;
  overdue_action_reminders: boolean;
  action_item_assignment_notification: boolean;
  auto_detect_language: boolean;
  show_original_language_segments: boolean;
  default_minutes_format: 'formal' | 'informal' | 'bullet';
  auto_send_minutes: boolean;
  auto_upload_on_wifi: boolean;
  default_output_language: string;
  data_retention_days: number | null;
}

// Billing
export interface Plan {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'paid' | 'pending' | 'failed';
  pdf_url?: string;
}

// API Response
export interface ApiResponse<T = any> {
  data: T;
  error?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  has_more: boolean;
}

// Analytics
export interface AnalyticsEvent {
  event: string;
  properties?: Record<string, any>;
  timestamp?: number;
}
