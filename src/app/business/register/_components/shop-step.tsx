import { TextField } from '@/components/shared/text-field';
import { COUNTRY_CODE } from '@/constants/auth.constants';
import { loadPhoneRules, toMobileDigits } from '@/lib/phone.utils';
import type { RegisterStepProps } from '@/types/shop.types';

export function ShopStep({ form, errors, onChange }: RegisterStepProps) {
  return (
    <>
      <TextField
        id="shopName"
        label="Shop name"
        required
        maxLength={80}
        autoComplete="organization"
        placeholder="e.g. Sri Balaji Xerox"
        hint="As on your shop board."
        value={form.shopName}
        error={errors.shopName}
        onChange={(event) => onChange({ shopName: event.target.value })}
      />
      <TextField
        id="phone"
        label="Shop phone"
        required
        prefix={COUNTRY_CODE}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        placeholder="e.g. 9876543210"
        value={form.phone}
        error={errors.phone}
        onFocus={loadPhoneRules}
        onChange={(event) => onChange({ phone: toMobileDigits(event.target.value) })}
      />
    </>
  );
}
