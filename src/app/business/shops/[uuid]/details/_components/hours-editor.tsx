import { useState } from 'react';
import { CheckField } from '@/components/shared/check-field';
import { FieldError } from '@/components/shared/field-error';
import { SelectField } from '@/components/shared/select-field';
import { Button } from '@/components/ui/button';
import { ModalBody, ModalFooter } from '@/components/ui/modal';
import { REGISTER_ERRORS, WEEKDAYS } from '@/constants/shop.constants';
import { ALL_DAY, closingTimes, isAllDay, isSameTimes, listWeek, OPENING_TIMES, showTimes, toWeek, USUAL_TIMES } from '@/lib/shop-hours.utils';
import type { DayTimes, WeekDay, WeekDayTimes } from '@/types/shop.types';
import { weekSchema } from '@/validators/shop.validators';
import { TimesNote } from '../../../../_components/times-note';

const OPEN_24_HOURS = ALL_DAY.closesAt;
const OPENING_CHOICES = [{ value: OPEN_24_HOURS, label: 'Open 24 hours' }, ...OPENING_TIMES];

interface HoursEditorProps {
  saved: WeekDay[];
  isSaving: boolean;
  onCancel: () => void;
  onSave: (week: WeekDay[]) => void;
}

export function HoursEditor({ saved, isSaving, onCancel, onSave }: HoursEditorProps) {
  const [days, setDays] = useState(() => listWeek(saved));
  const [changedDay, setChangedDay] = useState<number | null>(null);
  const [beforeCopy, setBeforeCopy] = useState<WeekDayTimes[] | null>(null);
  const hasChanges = JSON.stringify(toWeek(days)) !== JSON.stringify(toWeek(listWeek(saved)));

  function changeDay(weekday: number, changes: Partial<DayTimes>) {
    setDays(days.map((day) => (day.weekday === weekday ? { ...day, ...changes } : day)));
    setBeforeCopy(null);
    setChangedDay(changes.times ? weekday : null);
  }

  function copyToAll({ times }: WeekDayTimes) {
    setBeforeCopy(days);
    setDays(days.map((day) => (day.isClosed ? day : { ...day, times })));
  }

  function undoCopy() {
    if (beforeCopy) setDays(beforeCopy);
    setBeforeCopy(null);
  }

  function submit() {
    if (!hasChanges) return onCancel();
    if (weekSchema.safeParse(days).success) return onSave(toWeek(days));
    const wrong = days.find(({ isClosed, times }) => !isClosed && times.opensAt === times.closesAt);
    document.getElementById(wrong ? `closes-${wrong.weekday}` : `open-${days[0].weekday}`)?.focus();
  }

  return (
    <>
      <ModalBody>
        <ul className="-my-2 divide-y">
          {days.map((day) => {
            const { weekday, isClosed, times } = day;
            const isWrong = !isClosed && times.opensAt === times.closesAt;
            const canCopy = weekday === changedDay && !isWrong && days.some((other) => !other.isClosed && !isSameTimes(other.times, times));
            return (
              <li key={weekday} className="py-1 sm:py-1.5">
                <DayRow day={day} isLocked={isSaving} onChange={(changes) => changeDay(weekday, changes)} />
                {isWrong && <FieldError id={`times-${weekday}-error`}>{REGISTER_ERRORS.closesAt}</FieldError>}
                {!isClosed && weekday === changedDay && <TimesNote times={times} />}
                {weekday === changedDay && (canCopy || beforeCopy) && (
                  <div role="status" className="mt-1.5 mb-1 flex flex-wrap items-center justify-between gap-x-2 rounded-md bg-muted px-3 py-1 text-[15px]">
                    <span className="py-1.5">{beforeCopy ? `All open days are now ${showTimes(times)}.` : 'Same hours every open day?'}</span>
                    <Button variant="link" className="-mx-2" disabled={isSaving} onClick={() => (beforeCopy ? undoCopy() : copyToAll(day))}>
                      {beforeCopy ? 'Undo' : 'Copy to all'}
                    </Button>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
        {days.every(({ isClosed }) => isClosed) && <FieldError id="week-error">{REGISTER_ERRORS.closedDays}</FieldError>}
      </ModalBody>
      <ModalFooter isBusy={isSaving} onCancel={onCancel}>
        <Button isBusy={isSaving} busyText="Saving…" onClick={submit}>
          Save
        </Button>
      </ModalFooter>
    </>
  );
}

interface DayRowProps {
  day: WeekDayTimes;
  isLocked: boolean;
  onChange: (changes: Partial<DayTimes>) => void;
}

function DayRow({ day: { weekday, isClosed, times }, isLocked, onChange }: DayRowProps) {
  const name = WEEKDAYS[weekday];
  const isOpenAllDay = isAllDay(times);

  function changeOpening(time: string) {
    if (time === OPEN_24_HOURS) return onChange({ times: ALL_DAY });
    onChange({ times: { opensAt: time, closesAt: isOpenAllDay ? USUAL_TIMES.closesAt : times.closesAt } });
  }

  return (
    <div className="flex min-h-12 items-center justify-between gap-1.5">
      <CheckField id={`open-${weekday}`} isChecked={!isClosed} onChange={(isOpen) => !isLocked && onChange({ isClosed: !isOpen })}>
        <span className="sr-only">Open on {name}</span>
        <span aria-hidden="true" className="sm:hidden">
          {name.slice(0, 3)}
        </span>
        <span aria-hidden="true" className="max-sm:hidden">
          {name}
        </span>
      </CheckField>
      <div className="flex w-61 shrink-0 items-center gap-1.5 sm:w-80 sm:gap-2.5">
        {isClosed ? (
          <span className="px-2 text-muted-foreground sm:px-3">Closed</span>
        ) : (
          <>
            <div className="min-w-0 flex-1">
              <SelectField
                id={`opens-${weekday}`}
                label={`${name} opens at`}
                isLabelHidden
                isCompact
                disabled={isLocked}
                value={isOpenAllDay ? OPEN_24_HOURS : times.opensAt}
                options={OPENING_CHOICES}
                onChange={changeOpening}
              />
            </div>
            {!isOpenAllDay && (
              <>
                <span aria-hidden="true" className="max-sm:hidden">
                  to
                </span>
                <div className="min-w-0 flex-1">
                  <SelectField
                    id={`closes-${weekday}`}
                    label={`${name} closes at`}
                    isLabelHidden
                    isCompact
                    disabled={isLocked}
                    value={times.closesAt}
                    options={closingTimes(times.opensAt, times.closesAt)}
                    onChange={(time) => onChange({ times: { ...times, closesAt: time } })}
                  />
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
