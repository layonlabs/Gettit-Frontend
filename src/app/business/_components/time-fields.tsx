import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { CheckField } from '@/components/shared/check-field';
import { SelectField } from '@/components/shared/select-field';
import { REGISTER_ERRORS, USUAL_OPEN_HOURS } from '@/constants/shop.constants';
import { showCount } from '@/lib/common.utils';
import { ALL_DAY, closingTimes, countOpenHours, HALF_HOURS, isAllDay, showTime } from '@/lib/shop-hours.utils';
import { EMPTY_REGISTRATION } from '@/lib/shop-registration.utils';
import type { ShopTimes } from '@/types/shop.types';

const OPENING_TIMES = HALF_HOURS.map((time) => ({ value: time, label: showTime(time) }));
const ALL_DAY_CLOSING = [{ value: ALL_DAY.closesAt, label: showTime(ALL_DAY.closesAt) }];

interface TimeFieldsProps {
  times: ShopTimes;
  onChange: (times: ShopTimes) => void;
}

export function TimeFields({ times: { opensAt, closesAt }, onChange }: TimeFieldsProps) {
  const isOpenAllDay = isAllDay({ opensAt, closesAt });
  const [usualTimes, setUsualTimes] = useState({ opensAt: EMPTY_REGISTRATION.opensAt, closesAt: EMPTY_REGISTRATION.closesAt });
  const hours = isOpenAllDay ? 24 : countOpenHours(opensAt, closesAt);
  const isUnusual = !isOpenAllDay && (hours < USUAL_OPEN_HOURS.min || hours > USUAL_OPEN_HOURS.max);

  function toggleAllDay(isChecked: boolean) {
    if (isChecked) setUsualTimes({ opensAt, closesAt });
    onChange(isChecked ? ALL_DAY : usualTimes);
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="opensAt" label="Opens at" required disabled={isOpenAllDay} value={opensAt} options={OPENING_TIMES} onChange={(time) => onChange({ opensAt: time, closesAt })} />
        <SelectField
          id="closesAt"
          label="Closes at"
          required
          disabled={isOpenAllDay}
          value={closesAt}
          options={isOpenAllDay ? ALL_DAY_CLOSING : closingTimes(opensAt, closesAt)}
          error={hours ? undefined : REGISTER_ERRORS.closesAt}
          onChange={(time) => onChange({ opensAt, closesAt: time })}
        />
      </div>
      <div className="mt-2.5">
        <CheckField id="isOpenAllDay" isChecked={isOpenAllDay} onChange={toggleAllDay}>
          Open 24 hours
        </CheckField>
      </div>
      {hours > 0 && isUnusual && (
        <p role="status" className="mt-2 flex items-start gap-2.5 rounded-md bg-muted px-4 py-3.5">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          That&apos;s {showCount(hours, 'hour')} a day. Please check AM and PM.
        </p>
      )}
    </div>
  );
}
