'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { ROLE_HOME } from '@/constants/access.constants';
import { BAD_REQUEST_STATUS, REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { ADMIN_CODE_FORMAT_ERROR, ADMIN_LOGIN_EXPIRED_CODE, OTP_LENGTH, UserRole } from '@/constants/auth.constants';
import { useCountdown } from '@/hooks/use-countdown';
import { authApi } from '@/lib/api/auth.api';
import { ApiClientError } from '@/lib/api/fetcher';
import { showWait } from '@/lib/time.utils';
import type { AdminPasswordErrors } from '@/types/auth.types';
import { adminPasswordSchema } from '@/validators/auth.validators';
import { AdminCodeStep } from './admin-code-step';
import { AdminPasswordStep } from './admin-password-step';

const LOGIN_TOAST_ID = 'login';

export function AdminLoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginToken, setLoginToken] = useState('');
  const [code, setCode] = useState('');
  const [errors, setErrors] = useState<AdminPasswordErrors>({});
  const [codeError, setCodeError] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { seconds, start } = useCountdown();
  const waitError = seconds > 0 ? `Too many tries. You can try again in ${showWait(seconds)}.` : '';

  function goBack(message = '') {
    setLoginToken('');
    setCode('');
    setCodeError('');
    setPassword('');
    setErrors({ password: message });
  }

  async function run(action: () => Promise<void>, showError: (message: string) => void) {
    if (isBusy || isLoggedIn || seconds > 0) return;
    setIsBusy(true);
    try {
      await action();
    } catch (failure) {
      const { message, status, code: reason, retryAfterSeconds } = failure instanceof ApiClientError ? failure : new ApiClientError(REQUEST_FAILED_ERROR, 0);
      if (reason === ADMIN_LOGIN_EXPIRED_CODE) goBack(message);
      else if (retryAfterSeconds) start(retryAfterSeconds);
      else if (status === BAD_REQUEST_STATUS) showError(message);
      else toast.error(message, { id: LOGIN_TOAST_ID });
    } finally {
      setIsBusy(false);
    }
  }

  function submitPassword() {
    const checked = adminPasswordSchema.safeParse({ email, password });
    if (!checked.success) {
      const { fieldErrors } = checked.error.flatten();
      return setErrors({ email: fieldErrors.email?.[0], password: fieldErrors.password?.[0] });
    }
    setErrors({});
    void run(
      async () => setLoginToken((await authApi.checkAdminPassword(checked.data)).loginToken),
      (message) => setErrors({ password: message }),
    );
  }

  function submitCode(value: string) {
    if (value.length < OTP_LENGTH) return setCodeError(ADMIN_CODE_FORMAT_ERROR);
    setCodeError('');
    void run(
      async () => {
        try {
          await authApi.logInAdmin({ loginToken, code: value });
        } catch (failure) {
          setCode('');
          throw failure;
        }
        setIsLoggedIn(true);
        window.location.replace(ROLE_HOME[UserRole.ADMIN]);
      },
      setCodeError,
    );
  }

  if (loginToken) {
    return (
      <AdminCodeStep
        code={code}
        error={waitError || codeError}
        isBusy={isBusy || isLoggedIn}
        isBlocked={seconds > 0}
        onChange={(value) => {
          setCode(value);
          setCodeError('');
          if (value.length === OTP_LENGTH && value !== code) submitCode(value);
        }}
        onSubmit={() => submitCode(code)}
        onBack={() => goBack()}
      />
    );
  }

  return (
    <AdminPasswordStep
      email={email}
      password={password}
      errors={waitError ? { password: waitError } : errors}
      isBusy={isBusy}
      isBlocked={seconds > 0}
      onEmail={(value) => {
        setEmail(value);
        setErrors({});
      }}
      onPassword={(value) => {
        setPassword(value);
        setErrors({});
      }}
      onSubmit={submitPassword}
    />
  );
}
