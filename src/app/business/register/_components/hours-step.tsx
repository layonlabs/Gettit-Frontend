import { FieldError } from '@/components/shared/field-error';
import { SelectField } from '@/components/shared/select-field';
import { WEEKDAYS } from '@/constants/shop.constants';
import { HALF_HOURS, showHours, showTime } from '@/lib/shop-hours.utils';
import type { RegisterStepProps } from '@/types/shop.types';

const TIME_OPTIONS = HALF_HOURS.map((time) => ({ value: time, label: showTime(time) }));

export function HoursStep({ form, errors, onChange }: RegisterStepProps) {
  const isSummaryShown = form.opensAt !== form.closesAt && form.closedDays.length < WEEKDAYS.length;

  function toggleDay(day: number, isClosed: boolean) {
    onChange({ closedDays: isClosed ? [...form.closedDays, day].sort() : form.closedDays.filter((closed) => closed !== day) });
  }

  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="opensAt" label="Opens at" required value={form.opensAt} options={TIME_OPTIONS} onChange={(opensAt) => onChange({ opensAt, closesAt: form.closesAt })} />
        <SelectField id="closesAt" label="Closes at" required value={form.closesAt} options={TIME_OPTIONS} error={errors.closesAt} onChange={(closesAt) => onChange({ closesAt })} />
      </div>

      <fieldset aria-describedby={errors.closedDays ? 'closedDays-error' : undefined}>
        <legend className="mb-2 text-sm font-medium">
          Which days are you closed? <span className="font-normal text-muted-foreground">Leave empty if you open every day.</span>
        </legend>
        <div className="grid grid-cols-7 gap-1.5">
          {WEEKDAYS.map((name, day) => (
            <label key={name} className="relative cursor-pointer">
              <input
                id={day === 0 ? 'closedDays' : undefined}
                type="checkbox"
                aria-label={name}
                checked={form.closedDays.includes(day)}
                onChange={(event) => toggleDay(day, event.target.checked)}
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
              />
              <span className="grid h-11.5 place-items-center rounded-md border border-input text-sm font-medium outline-offset-2 peer-checked:border-primary peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-ring">
                {name.slice(0, 3)}
              </span>
            </label>
          ))}
        </div>
        {errors.closedDays && <FieldError id="closedDays-error">{errors.closedDays}</FieldError>}
      </fieldset>

      {isSummaryShown && (
        <p role="status" className="rounded-md bg-muted px-4 py-3.5">
          {showHours(form)}
        </p>
      )}
    </>
  );
}
