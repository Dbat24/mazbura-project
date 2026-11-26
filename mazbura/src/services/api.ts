import axios, { AxiosInstance, AxiosError } from 'axios';
import { authStore } from '@/store/authStore';
import { API_ENDPOINTS } from '@/config/api';
import { mockAuthService } from '@/services/mockApi';

const isDevelopment = import.meta.env.DEV;

class ApiService {
  private client: AxiosInstance;
  private baseURL: string;

  constructor() {
    this.baseURL = import.meta.env.VITE_API_URL || 'https://api.mazbura.app';

    this.client = axios.create({
      baseURL: this.baseURL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add auth token
    this.client.interceptors.request.use(
      (config) => {
        const token = authStore.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          authStore.clear();
          window.location.href = '/auth/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async signup(data: { email: string; password: string; name: string }) {
    if (isDevelopment) {
      try {
        const response = await mockAuthService.signup(data);
        return { data: response };
      } catch (error: any) {
        return Promise.reject(error);
      }
    }
    return this.client.post(API_ENDPOINTS.AUTH.SIGNUP, data);
  }

  async login(data: { email: string; password: string }) {
    if (isDevelopment) {
      try {
        const response = await mockAuthService.login(data);
        return { data: response };
      } catch (error: any) {
        return Promise.reject(error);
      }
    }
    return this.client.post(API_ENDPOINTS.AUTH.LOGIN, data);
  }

  async logout() {
    if (isDevelopment) {
      return { data: { success: true } };
    }
    return this.client.post(API_ENDPOINTS.AUTH.LOGOUT);
  }

  async forgotPassword(data: { email: string }) {
    if (isDevelopment) {
      try {
        const response = await mockAuthService.forgotPassword(data);
        return { data: response };
      } catch (error: any) {
        return Promise.reject(error);
      }
    }
    return this.client.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, data);
  }

  async resetPassword(data: { token: string; password: string }) {
    if (isDevelopment) {
      try {
        const response = await mockAuthService.resetPassword(data);
        return { data: response };
      } catch (error: any) {
        return Promise.reject(error);
      }
    }
    return this.client.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, data);
  }

  async verifyEmail(data: { token: string }) {
    if (isDevelopment) {
      try {
        const response = await mockAuthService.verifyEmail(data);
        return { data: response };
      } catch (error: any) {
        return Promise.reject(error);
      }
    }
    return this.client.post(API_ENDPOINTS.AUTH.VERIFY_EMAIL, data);
  }

  // User endpoints
  async getProfile() {
    return this.client.get(API_ENDPOINTS.USERS.PROFILE);
  }

  async updateProfile(data: any) {
    return this.client.put(API_ENDPOINTS.USERS.PROFILE, data);
  }

  async changePassword(data: { current_password: string; new_password: string }) {
    return this.client.post(API_ENDPOINTS.USERS.CHANGE_PASSWORD, data);
  }

  async deleteAccount() {
    return this.client.delete(API_ENDPOINTS.USERS.DELETE_ACCOUNT);
  }

  // Meeting endpoints
  async getMeetings(params?: { page?: number; limit?: number; search?: string }) {
    return this.client.get(API_ENDPOINTS.MEETINGS.LIST, { params });
  }

  async getMeeting(id: string) {
    return this.client.get(API_ENDPOINTS.MEETINGS.DETAIL(id));
  }

  async createMeeting(data: any) {
    return this.client.post(API_ENDPOINTS.MEETINGS.CREATE, data);
  }

  async updateMeeting(id: string, data: any) {
    return this.client.put(API_ENDPOINTS.MEETINGS.UPDATE(id), data);
  }

  async deleteMeeting(id: string) {
    return this.client.delete(API_ENDPOINTS.MEETINGS.DELETE(id));
  }

  async uploadMeetingFile(file: File, meetingId?: string) {
    const formData = new FormData();
    formData.append('file', file);
    if (meetingId) {
      formData.append('meeting_id', meetingId);
    }

    return this.client.post(API_ENDPOINTS.MEETINGS.UPLOAD, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }

  async getMeetingStatus(uploadId: string) {
    return this.client.get(API_ENDPOINTS.MEETINGS.STATUS(uploadId));
  }

  async getSummary(meetingId: string) {
    return this.client.get(API_ENDPOINTS.MEETINGS.SUMMARY(meetingId));
  }

  async generateSummary(meetingId: string) {
    return this.client.post(API_ENDPOINTS.MEETINGS.GENERATE_SUMMARY(meetingId));
  }

  async getTranscript(meetingId: string) {
    return this.client.get(API_ENDPOINTS.MEETINGS.TRANSCRIPT(meetingId));
  }

  // Action items endpoints
  async getActionItems(meetingId: string) {
    return this.client.get(API_ENDPOINTS.ACTIONS.LIST(meetingId));
  }

  async createActionItem(meetingId: string, data: any) {
    return this.client.post(API_ENDPOINTS.ACTIONS.CREATE(meetingId), data);
  }

  async updateActionItem(meetingId: string, actionId: string, data: any) {
    return this.client.put(
      API_ENDPOINTS.ACTIONS.UPDATE(meetingId, actionId),
      data
    );
  }

  async deleteActionItem(meetingId: string, actionId: string) {
    return this.client.delete(
      API_ENDPOINTS.ACTIONS.DELETE(meetingId, actionId)
    );
  }

  async completeActionItem(meetingId: string, actionId: string) {
    return this.client.post(
      API_ENDPOINTS.ACTIONS.COMPLETE(meetingId, actionId)
    );
  }

  // Attendee endpoints
  async getAttendees(meetingId: string) {
    return this.client.get(API_ENDPOINTS.ATTENDEES.LIST(meetingId));
  }

  async addAttendee(meetingId: string, data: any) {
    return this.client.post(API_ENDPOINTS.ATTENDEES.ADD(meetingId), data);
  }

  async removeAttendee(meetingId: string, attendeeId: string) {
    return this.client.delete(
      API_ENDPOINTS.ATTENDEES.REMOVE(meetingId, attendeeId)
    );
  }

  // Email endpoints
  async sendMinutes(meetingId: string, data: any) {
    return this.client.post(API_ENDPOINTS.EMAIL.SEND_MINUTES(meetingId), data);
  }

  // Billing endpoints
  async getPlans() {
    return this.client.get(API_ENDPOINTS.BILLING.PLANS);
  }

  async getSubscription() {
    return this.client.get(API_ENDPOINTS.BILLING.SUBSCRIPTION);
  }

  async createSubscription(planId: string) {
    return this.client.post(API_ENDPOINTS.BILLING.CREATE_SUBSCRIPTION, {
      plan_id: planId,
    });
  }

  async cancelSubscription() {
    return this.client.post(API_ENDPOINTS.BILLING.CANCEL_SUBSCRIPTION);
  }

  async getUsage() {
    return this.client.get(API_ENDPOINTS.BILLING.USAGE);
  }

  // OAuth endpoints
  async getGoogleAuthUrl() {
    return this.client.get(API_ENDPOINTS.AUTH.GOOGLE_AUTH_URL);
  }

  async googleCallback(data: { code: string }) {
    return this.client.post(API_ENDPOINTS.AUTH.GOOGLE_CALLBACK, data);
  }
}

export const apiService = new ApiService();
