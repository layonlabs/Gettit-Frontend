import { TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { CheckField } from '@/components/shared/check-field';
import { SelectField } from '@/components/shared/select-field';
import { REGISTER_ERRORS, USUAL_OPEN_HOURS } from '@/constants/shop.constants';
import { showCount } from '@/lib/common.utils';
import { ALL_DAY, closingTimes, countOpenHours, HALF_HOURS, isAllDay, showTime } from '@/lib/shop-hours.utils';
import { USUAL_TIMES } from '@/lib/shop-registration.utils';
import type { ShopTimes } from '@/types/shop.types';

const OPENING_TIMES = HALF_HOURS.map((time) => ({ value: time, label: showTime(time) }));

interface TimeFieldsProps {
  times: ShopTimes;
  normalTimes?: ShopTimes;
  isClosed?: boolean;
  onChange: (times: ShopTimes) => void;
  onCloseDay?: (isClosed: boolean) => void;
}

export function TimeFields({ times, normalTimes = USUAL_TIMES, isClosed = false, onChange, onCloseDay }: TimeFieldsProps) {
  const [keptTimes, setKeptTimes] = useState(isAllDay(normalTimes) ? USUAL_TIMES : normalTimes);
  const isOpenAllDay = isAllDay(times) && !isClosed;
  const isLocked = isOpenAllDay || isClosed;
  const { opensAt, closesAt } = isAllDay(times) ? keptTimes : times;
  const hours = countOpenHours(opensAt, closesAt);
  const isUnusual = hours > 0 && (hours < USUAL_OPEN_HOURS.min || hours > USUAL_OPEN_HOURS.max);

  function toggleAllDay(isChecked: boolean) {
    if (isChecked) setKeptTimes({ opensAt, closesAt });
    onChange(isChecked ? ALL_DAY : keptTimes);
    onCloseDay?.(false);
  }

  function toggleClosed(isChecked: boolean) {
    if (isOpenAllDay && !isAllDay(normalTimes)) onChange(keptTimes);
    onCloseDay?.(isChecked);
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3">
        <SelectField id="opensAt" label="Opens at" disabled={isLocked} value={opensAt} options={OPENING_TIMES} onChange={(time) => onChange({ opensAt: time, closesAt })} />
        <SelectField
          id="closesAt"
          label="Closes at"
          disabled={isLocked}
          value={closesAt}
          options={closingTimes(opensAt, closesAt)}
          error={hours || isLocked ? undefined : REGISTER_ERRORS.closesAt}
          onChange={(time) => onChange({ opensAt, closesAt: time })}
        />
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-x-3">
        <CheckField id="isOpenAllDay" isChecked={isOpenAllDay} onChange={toggleAllDay}>
          Open 24 hours
        </CheckField>
        {onCloseDay && (
          <CheckField id="isClosed" isChecked={isClosed} onChange={toggleClosed}>
            Closed all day
          </CheckField>
        )}
      </div>
      {isUnusual && !isLocked && (
        <p role="status" className="mt-2 flex items-start gap-2.5 rounded-md bg-muted px-4 py-3.5">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
          That&apos;s {showCount(hours, 'hour')} a day. Please check AM and PM.
        </p>
      )}
    </div>
  );
}
