import type { LoggedInUser, OtpAttempt, OtpRequest, OtpSent } from '@/types/auth.types';
import { api } from './fetcher';

export const authApi = {
  sendOtp: (request: OtpRequest) => api.post<OtpSent>('/auth/otp/send', request),
  verifyOtp: (attempt: OtpAttempt) => api.post<{ user: LoggedInUser }>('/auth/otp/verify', attempt),
  me: () => api.get<{ user: LoggedInUser }>('/auth/me'),
  logout: () => api.post<void>('/auth/logout'),
};
