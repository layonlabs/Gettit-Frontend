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

export interface LoggedInUser {
  uuid: string;
  name: string | null;
  phone: string | null;
  email: string | null;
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
