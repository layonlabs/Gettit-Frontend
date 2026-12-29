import { CheckField } from '@/components/shared/check-field';
import { TextField } from '@/components/shared/text-field';
import { COUNTRY_CODE } from '@/constants/auth.constants';
import { loadPhoneRules, toMobileDigits } from '@/lib/phone.utils';
import type { RegisterStepProps, ShopPhoto } from '@/types/shop.types';
import { ShopPhotos } from './shop-photos';

interface ShopStepProps extends RegisterStepProps {
  photos: ShopPhoto[];
  onPhotosChange: (photos: ShopPhoto[]) => void;
}

export function ShopStep({ form, errors, onChange, photos, onPhotosChange }: ShopStepProps) {
  return (
    <>
      <ShopPhotos photos={photos} onChange={onPhotosChange} />
      <TextField
        id="shopName"
        label="Shop name"
        required
        maxLength={80}
        autoComplete="organization"
        placeholder="As on your shop board"
        value={form.shopName}
        error={errors.shopName}
        onChange={(event) => onChange({ shopName: event.target.value })}
      />
      <CheckField id="hasOtherLegalName" isChecked={form.hasOtherLegalName} onChange={(hasOtherLegalName) => onChange({ hasOtherLegalName, legalName: '' })}>
        My shop is registered under a different name
      </CheckField>
      {form.hasOtherLegalName && (
        <TextField
          id="legalName"
          label="Registered name"
          required
          maxLength={120}
          hint="As on your GST, Udyam or shop licence."
          value={form.legalName}
          error={errors.legalName}
          onChange={(event) => onChange({ legalName: event.target.value })}
        />
      )}
      <TextField
        id="phone"
        label="Shop phone"
        required
        prefix={COUNTRY_CODE}
        type="tel"
        inputMode="numeric"
        autoComplete="tel-national"
        value={form.phone}
        error={errors.phone}
        onFocus={loadPhoneRules}
        onChange={(event) => onChange({ phone: toMobileDigits(event.target.value) })}
      />
    </>
  );
}
