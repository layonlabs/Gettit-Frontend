'use client';

import { ROLE_HOME } from '@/constants/access.constants';
import { ToastId } from '@/constants/app.constants';
import { usePhoneOtp } from '@/hooks/use-phone-otp';
import { authApi } from '@/lib/api/auth.api';
import type { OtpLoginRole } from '@/types/auth.types';
import { OtpStep } from './otp-step';
import { PhoneStep } from './phone-step';

export function LoginForm({ role }: { role: OtpLoginRole }) {
  const phoneOtp = usePhoneOtp({
    toastId: ToastId.LOGIN,
    send: (phone) => authApi.sendOtp({ phone, role }),
    verify: (phone, otp) => authApi.verifyOtp({ phone, role, otp }),
    onVerified: () => window.location.replace(ROLE_HOME[role]),
  });

  return phoneOtp.isOtpStep ? <OtpStep phoneOtp={phoneOtp} /> : <PhoneStep role={role} phoneOtp={phoneOtp} />;
}
