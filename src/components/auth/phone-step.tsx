import Link from 'next/link';
import { Button } from '@/components/shared/button';
import { TextField } from '@/components/shared/text-field';
import { COUNTRY_CODE, UserRole } from '@/constants/auth.constants';
import { LEGAL_PATHS } from '@/constants/paths.constants';
import { loadPhoneRules, toMobileDigits } from '@/lib/phone.utils';
import type { OtpLoginRole } from '@/types/auth.types';

const TITLES = {
  [UserRole.CUSTOMER]: 'Get it printed nearby',
  [UserRole.SHOP]: 'Get print orders nearby',
};

const LEGAL_LINK = 'text-foreground underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring';

interface PhoneStepProps {
  role: OtpLoginRole;
  phone: string;
  error: string;
  isBusy: boolean;
  isBlocked: boolean;
  onChange: (phone: string) => void;
  onSubmit: () => void;
}

export function PhoneStep({ role, phone, error, isBusy, isBlocked, onChange, onSubmit }: PhoneStepProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">{TITLES[role]}</h1>

      <div className="mt-7">
        <TextField
          id="phone"
          label="Mobile number"
          isLabelHidden
          prefix={COUNTRY_CODE}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          placeholder="Enter mobile number"
          value={phone}
          error={error}
          onFocus={loadPhoneRules}
          onChange={(event) => onChange(toMobileDigits(event.target.value))}
        />
      </div>

      <Button type="submit" isBusy={isBusy} busyText="Sending OTP…" disabled={isBlocked} className="mt-5 w-full">
        Continue
      </Button>
      <p className="mt-6 text-[13px] text-balance text-muted-foreground">
        By continuing, you agree to our{' '}
        <Link href={LEGAL_PATHS.terms} prefetch={false} className={LEGAL_LINK}>
          Terms
        </Link>{' '}
        and{' '}
        <Link href={LEGAL_PATHS.privacy} prefetch={false} className={LEGAL_LINK}>
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
