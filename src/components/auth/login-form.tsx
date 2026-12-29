'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { BAD_REQUEST_STATUS, REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { COUNTRY_CODE, OTP_FORMAT_ERROR, OTP_LENGTH, PHONE_ERROR } from '@/constants/auth.constants';
import { LANDING_PATHS } from '@/constants/paths.constants';
import { useCountdown } from '@/hooks/use-countdown';
import { authApi } from '@/lib/api/auth.api';
import { ApiClientError } from '@/lib/api/fetcher';
import { isIndianMobile } from '@/lib/phone.utils';
import { showWait } from '@/lib/time.utils';
import type { OtpLoginRole } from '@/types/auth.types';
import { OtpStep } from './otp-step';
import { PhoneStep } from './phone-step';

const LOGIN_TOAST_ID = 'login';

export function LoginForm({ role }: { role: OtpLoginRole }) {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLimited, setIsLimited] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { seconds, start } = useCountdown();
  const isBlocked = isLimited && seconds > 0;

  async function run(action: () => Promise<void>) {
    if (isBusy || isLoggedIn) return;
    setIsBusy(true);
    setError('');
    setIsLimited(false);
    try {
      await action();
    } catch (failure) {
      const { message, status, retryAfterSeconds } = failure instanceof ApiClientError ? failure : new ApiClientError(REQUEST_FAILED_ERROR, 0);
      if (retryAfterSeconds) {
        start(retryAfterSeconds);
        setIsLimited(true);
      } else if (status === BAD_REQUEST_STATUS) {
        setError(message);
      } else {
        toast.error(message, { id: LOGIN_TOAST_ID });
      }
    } finally {
      setIsBusy(false);
    }
  }

  async function sendOtp() {
    const { resendInSeconds } = await authApi.sendOtp({ phone: COUNTRY_CODE + phone, role });
    start(resendInSeconds);
    setSentTo(phone);
    setOtp('');
    setIsOtpStep(true);
  }

  const submitPhone = () =>
    run(async () => {
      if (!(await isIndianMobile(phone))) setError(PHONE_ERROR);
      else if (phone === sentTo && seconds > 0) setIsOtpStep(true);
      else await sendOtp();
    });

  function submitOtp(code: string) {
    if (code.length < OTP_LENGTH) return setError(OTP_FORMAT_ERROR);
    void run(async () => {
      try {
        await authApi.verifyOtp({ phone: COUNTRY_CODE + phone, role, otp: code });
      } catch (failure) {
        setOtp('');
        throw failure;
      }
      setIsLoggedIn(true);
      router.replace(LANDING_PATHS.home);
    });
  }

  const shownError = isBlocked ? `You can ask for another OTP in ${showWait(seconds)}.` : error;

  if (isOtpStep) {
    return (
      <OtpStep
        phone={phone}
        otp={otp}
        error={shownError}
        isBusy={isBusy || isLoggedIn}
        resendIn={seconds}
        onChange={(value) => {
          setOtp(value);
          setError('');
          if (value.length === OTP_LENGTH && value !== otp) submitOtp(value);
        }}
        onSubmit={() => submitOtp(otp)}
        onResend={() => run(sendOtp)}
        onChangeNumber={() => {
          setIsOtpStep(false);
          setOtp('');
          setError('');
        }}
      />
    );
  }

  return (
    <PhoneStep
      role={role}
      phone={phone}
      error={shownError}
      isBusy={isBusy}
      isBlocked={isBlocked}
      onChange={(value) => {
        setPhone(value);
        setError('');
        setIsLimited(false);
      }}
      onSubmit={submitPhone}
    />
  );
}
