import { useState } from 'react';
import toast from 'react-hot-toast';
import { FIELD_ERROR_STATUSES, REQUEST_FAILED_ERROR, type ToastId } from '@/constants/app.constants';
import { COUNTRY_CODE, OTP_FORMAT_ERROR, OTP_LENGTH, PHONE_ERROR } from '@/constants/auth.constants';
import { ApiClientError } from '@/lib/api/fetcher';
import { isIndianMobile } from '@/lib/phone.utils';
import { showWait } from '@/lib/time.utils';
import type { OtpSent, PhoneOtp } from '@/types/auth.types';
import { useCountdown } from './use-countdown';

interface PhoneOtpOptions {
  toastId: ToastId;
  send: (phone: string) => Promise<OtpSent>;
  verify: (phone: string, otp: string) => Promise<unknown>;
  onVerified: () => void;
}

export function usePhoneOtp({ toastId, send, verify, onVerified }: PhoneOtpOptions): PhoneOtp {
  const [phone, setPhone] = useState('');
  const [sentTo, setSentTo] = useState('');
  const [isOtpStep, setIsOtpStep] = useState(false);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLimited, setIsLimited] = useState(false);
  const [isBusy, setIsBusy] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const { seconds, start } = useCountdown();
  const isBlocked = isLimited && seconds > 0;
  const fullPhone = COUNTRY_CODE + phone;

  async function run(action: () => Promise<void>) {
    if (isBusy || isVerified) return;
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
      } else if (FIELD_ERROR_STATUSES.includes(status)) {
        setError(message);
      } else {
        toast.error(message, { id: toastId });
      }
    } finally {
      setIsBusy(false);
    }
  }

  async function sendOtp() {
    const { resendInSeconds } = await send(fullPhone);
    start(resendInSeconds);
    setSentTo(phone);
    setOtp('');
    setIsOtpStep(true);
  }

  function checkOtp(code: string) {
    if (code.length < OTP_LENGTH) return setError(OTP_FORMAT_ERROR);
    void run(async () => {
      try {
        await verify(fullPhone, code);
      } catch (failure) {
        setOtp('');
        throw failure;
      }
      setIsVerified(true);
      onVerified();
    });
  }

  return {
    phone,
    otp,
    error: isBlocked ? `You can ask for another OTP in ${showWait(seconds)}.` : error,
    isBusy: isBusy || isVerified,
    isBlocked,
    isOtpStep,
    resendIn: seconds,
    changePhone: (value) => {
      setPhone(value);
      setError('');
      setIsLimited(false);
    },
    submitPhone: () =>
      void run(async () => {
        if (!(await isIndianMobile(phone))) setError(PHONE_ERROR);
        else if (phone === sentTo && seconds > 0) setIsOtpStep(true);
        else await sendOtp();
      }),
    changeOtp: (value) => {
      setOtp(value);
      setError('');
      if (value.length === OTP_LENGTH && value !== otp) checkOtp(value);
    },
    submitOtp: () => checkOtp(otp),
    resend: () => void run(sendOtp),
    changeNumber: () => {
      setIsOtpStep(false);
      setOtp('');
      setError('');
    },
  };
}
