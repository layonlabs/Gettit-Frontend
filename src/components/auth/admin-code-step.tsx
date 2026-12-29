import { useEffect, useRef } from 'react';
import { FieldError } from '@/components/shared/field-error';
import { OtpInput } from '@/components/shared/otp-input';
import { Button } from '@/components/ui/button';

const ERROR_ID = 'code-error';

interface AdminCodeStepProps {
  code: string;
  error: string;
  isBusy: boolean;
  isBlocked: boolean;
  onChange: (code: string) => void;
  onSubmit: () => void;
  onBack: () => void;
}

export function AdminCodeStep({ code, error, isBusy, isBlocked, onChange, onSubmit, onBack }: AdminCodeStepProps) {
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
      <p className="text-sm font-medium text-muted-foreground">Step 2 of 2</p>
      <h1 className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">Enter the 6-digit code</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Open your authenticator app and type the code for Gettit Admin.</p>

      <label htmlFor="code" className="sr-only">
        6-digit code
      </label>
      <div className="mt-7">
        <OtpInput ref={input} id="code" value={code} onChange={onChange} errorId={error ? ERROR_ID : undefined} />
      </div>
      {error && <FieldError id={ERROR_ID}>{error}</FieldError>}

      <Button type="submit" isBusy={isBusy} busyText="Checking…" disabled={isBlocked} className="mt-6 w-full">
        Log in
      </Button>
      <div className="mt-3 text-center">
        <Button variant="link" onClick={onBack} disabled={isBusy}>
          Use another account
        </Button>
      </div>
    </form>
  );
}
