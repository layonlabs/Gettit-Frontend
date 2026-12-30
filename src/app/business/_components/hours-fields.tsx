import { CheckField } from '@/components/shared/check-field';
import { FieldError } from '@/components/shared/field-error';
import { REGISTER_ERRORS, WEEKDAYS } from '@/constants/shop.constants';
import type { ShopHours } from '@/types/shop.types';
import { TimeFields } from './time-fields';

interface HoursFieldsProps {
  hours: ShopHours;
  onChange: (changes: Partial<ShopHours>) => void;
}

export function HoursFields({ hours: { opensAt, closesAt, closedDays }, onChange }: HoursFieldsProps) {
  const isNeverOpen = closedDays.length === WEEKDAYS.length;

  function toggleDay(day: number, isOpen: boolean) {
    onChange({ closedDays: isOpen ? closedDays.filter((closed) => closed !== day) : [...closedDays, day].sort() });
  }

  return (
    <>
      <TimeFields times={{ opensAt, closesAt }} onChange={onChange} />

      <fieldset aria-describedby={isNeverOpen ? 'closedDays-error' : undefined} className="mt-2">
        <legend className="mb-1 text-sm font-medium">Open on these days</legend>
        <div className="grid grid-cols-2 gap-x-3 sm:grid-cols-3">
          {WEEKDAYS.map((name, day) => (
            <CheckField key={name} id={day === 0 ? 'closedDays' : `day-${day}`} isChecked={!closedDays.includes(day)} onChange={(isOpen) => toggleDay(day, isOpen)}>
              {name}
            </CheckField>
          ))}
        </div>
        {isNeverOpen && <FieldError id="closedDays-error">{REGISTER_ERRORS.closedDays}</FieldError>}
      </fieldset>
    </>
  );
}
