import { Button } from '@/components/ui/button';
import { TextField } from '@/components/shared/text-field';
import { LegalLinks } from '@/components/shared/legal-links';
import { COUNTRY_CODE } from '@/constants/auth.constants';
import { LOGIN_TITLES } from '@/data/auth.data';
import { loadPhoneRules, toMobileDigits } from '@/lib/phone.utils';
import type { OtpLoginRole } from '@/types/auth.types';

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
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight">{LOGIN_TITLES[role]}</h1>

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
        <LegalLinks terms="Terms" />.
      </p>
    </form>
  );
}
