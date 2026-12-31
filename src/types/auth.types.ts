import type { UserRole } from '@/constants/auth.constants';

export type OtpLoginRole = UserRole.CUSTOMER | UserRole.SHOP;

export interface OtpRequest {
  phone: string;
  role: OtpLoginRole;
}

export interface OtpAttempt extends OtpRequest {
  otp: string;
}

export interface OtpSent {
  resendInSeconds: number;
  expiresInSeconds: number;
}

export interface PhoneOtp {
  phone: string;
  otp: string;
  error: string;
  isBusy: boolean;
  isBlocked: boolean;
  isOtpStep: boolean;
  resendIn: number;
  changePhone: (phone: string) => void;
  submitPhone: () => void;
  changeOtp: (otp: string) => void;
  submitOtp: () => void;
  resend: () => void;
  changeNumber: () => void;
}

export interface LoggedInUser {
  uuid: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  photoUrl: string | null;
  role: UserRole;
}

export interface AdminPassword {
  email: string;
  password: string;
}

export interface AdminCode {
  loginToken: string;
  code: string;
}

export type AdminPasswordErrors = Partial<AdminPassword>;
