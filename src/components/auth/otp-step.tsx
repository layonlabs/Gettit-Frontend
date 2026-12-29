import { useEffect, useRef } from 'react';
import { Button } from '@/components/shared/button';
import { FieldError } from '@/components/shared/field-error';
import { OtpInput } from '@/components/shared/otp-input';
import { showMobile } from '@/lib/phone.utils';
import { showWait } from '@/lib/time.utils';

const ERROR_ID = 'otp-error';

interface OtpStepProps {
  phone: string;
  otp: string;
  error: string;
  isBusy: boolean;
  resendIn: number;
  onChange: (otp: string) => void;
  onSubmit: () => void;
  onResend: () => void;
  onChangeNumber: () => void;
}

export function OtpStep({ phone, otp, error, isBusy, resendIn, onChange, onSubmit, onResend, onChangeNumber }: OtpStepProps) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => input.current?.focus(), []);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
        input.current?.focus();
      }}
    >
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Enter the OTP</h1>
      <div className="flex flex-wrap items-center justify-center text-[15px] text-muted-foreground">
        <p className="whitespace-nowrap tabular-nums">Sent to {showMobile(phone)}</p>
        <Button variant="link" onClick={onChangeNumber} disabled={isBusy} aria-label="Change number">
          Change
        </Button>
      </div>

      <label htmlFor="otp" className="sr-only">
        6-digit OTP
      </label>
      <div className="mt-3">
        <OtpInput ref={input} id="otp" value={otp} onChange={onChange} errorId={error ? ERROR_ID : undefined} />
      </div>
      {error && <FieldError id={ERROR_ID}>{error}</FieldError>}

      <Button type="submit" isBusy={isBusy} busyText="Checking…" className="mt-5 w-full">
        Verify
      </Button>
      <div className="mt-2 flex min-h-11 items-center justify-center text-[15px]">
        {resendIn > 0 ? (
          <p className="text-muted-foreground tabular-nums">Resend OTP in {showWait(resendIn)}</p>
        ) : (
          <Button variant="link" onClick={onResend} disabled={isBusy}>
            Resend OTP
          </Button>
        )}
      </div>
    </form>
  );
}
