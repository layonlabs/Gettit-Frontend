import { useState } from 'react';
import { CheckField } from '@/components/shared/check-field';
import { SelectField } from '@/components/shared/select-field';
import { REGISTER_ERRORS } from '@/constants/shop.constants';
import { ALL_DAY, closingTimes, countOpenHours, isAllDay, OPENING_TIMES, USUAL_TIMES } from '@/lib/shop-hours.utils';
import type { ShopTimes } from '@/types/shop.types';
import { TimesNote } from './times-note';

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

  function toggleAllDay(isChecked: boolean) {
    if (isChecked) setKeptTimes({ opensAt, closesAt });
    onCloseDay?.(false);
    onChange(isChecked ? ALL_DAY : keptTimes);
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
      {!isLocked && <TimesNote times={times} />}
    </div>
  );
}
