import { useEffect, useRef } from 'react';
import { FieldError } from '@/components/shared/field-error';
import { OtpInput } from '@/components/shared/otp-input';
import { Button } from '@/components/ui/button';
import { showMobile } from '@/lib/phone.utils';
import { showWait } from '@/lib/time.utils';
import type { PhoneOtp } from '@/types/auth.types';

const ERROR_ID = 'otp-error';

interface OtpFieldsProps {
  phoneOtp: PhoneOtp;
  children?: React.ReactNode;
}

export function OtpFields({ phoneOtp, children }: OtpFieldsProps) {
  const { phone, otp, error, isBusy, resendIn, changeOtp, resend, changeNumber } = phoneOtp;
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isBusy) input.current?.focus();
  }, [isBusy]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-center text-[15px] text-muted-foreground">
        <p className="whitespace-nowrap tabular-nums">Sent to {showMobile(phone)}</p>
        <Button variant="link" onClick={changeNumber} disabled={isBusy} aria-label="Change number">
          Change
        </Button>
      </div>

      <label htmlFor="otp" className="sr-only">
        6-digit OTP
      </label>
      <div className="mt-3">
        <OtpInput ref={input} id="otp" value={otp} onChange={changeOtp} errorId={error ? ERROR_ID : undefined} />
      </div>
      {error && <FieldError id={ERROR_ID}>{error}</FieldError>}

      {children}
      <div className="mt-2 flex min-h-11 items-center justify-center text-[15px]">
        {resendIn > 0 ? (
          <p className="text-muted-foreground tabular-nums">Resend OTP in {showWait(resendIn)}</p>
        ) : (
          <Button variant="link" onClick={resend} disabled={isBusy}>
            Resend OTP
          </Button>
        )}
      </div>
    </>
  );
}
