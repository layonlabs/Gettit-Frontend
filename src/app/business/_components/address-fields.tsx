import { SearchSelectField } from '@/components/shared/search-select-field';
import { SuggestField } from '@/components/shared/suggest-field';
import { TextField } from '@/components/shared/text-field';
import { INDIAN_STATES, PINCODE_LENGTH } from '@/constants/address.constants';
import { NON_DIGIT_PATTERN } from '@/constants/patterns.constants';
import { usePincode } from '@/hooks/use-pincode';
import type { RegisterStepProps } from '@/types/shop.types';
import { LocationPicker } from './location-picker';

export function AddressFields({ form, errors, onChange }: RegisterStepProps) {
  const { areas, markTyped } = usePincode(form.pincode, onChange);

  function changePincode(value: string) {
    const pincode = value.replace(NON_DIGIT_PATTERN, '').slice(0, PINCODE_LENGTH);
    markTyped(pincode);
    onChange({ pincode });
  }

  return (
    <>
      <LocationPicker location={form.location} error={errors.location} onChange={(location, address) => onChange({ location, ...address })} />
      {form.location && (
        <>
          <TextField
            id="addressLine1"
            label="Shop number and building"
            required
            maxLength={120}
            autoComplete="address-line1"
            placeholder="e.g. Shop 3, Balaji Complex"
            value={form.addressLine1}
            error={errors.addressLine1}
            onChange={(event) => onChange({ addressLine1: event.target.value })}
          />
          <TextField
            id="addressLine2"
            label="Street or landmark"
            isOptional
            maxLength={120}
            autoComplete="address-line2"
            placeholder="e.g. 12 Gandhi Street"
            value={form.addressLine2}
            onChange={(event) => onChange({ addressLine2: event.target.value })}
          />
          <div className="grid grid-cols-2 gap-x-3 gap-y-4.5">
            <TextField
              id="pincode"
              label="PIN code"
              required
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="e.g. 600032"
              value={form.pincode}
              error={errors.pincode}
              onChange={(event) => changePincode(event.target.value)}
            />
            <SuggestField
              id="area"
              label="Area"
              required
              maxLength={60}
              placeholder="e.g. Guindy"
              value={form.area}
              suggestions={areas}
              error={errors.area}
              onChange={(area) => onChange({ area })}
            />
            <TextField
              id="city"
              label="City"
              required
              maxLength={60}
              autoComplete="address-level2"
              placeholder="e.g. Chennai"
              value={form.city}
              error={errors.city}
              onChange={(event) => onChange({ city: event.target.value })}
            />
            <SearchSelectField id="state" label="State" required placeholder="Choose state" value={form.state} options={INDIAN_STATES} error={errors.state} onChange={(state) => onChange({ state })} />
          </div>
        </>
      )}
    </>
  );
}
