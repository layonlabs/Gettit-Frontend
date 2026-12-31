import Link from 'next/link';
import { useState } from 'react';
import { SelectField } from '@/components/shared/select-field';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { WEEKDAYS } from '@/constants/shop.constants';
import { ToastId } from '@/constants/app.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { countOpenHours, isAllDay } from '@/lib/shop-hours.utils';
import { getDayTimes, listOtherDays } from '@/lib/shop-opening.utils';
import { showShortDate, weekdayOf } from '@/lib/time.utils';
import type { ShopOpening, ShopTimes, WeekDay } from '@/types/shop.types';
import { TimeFields } from './time-fields';

interface SpecialHoursModalProps {
  isOpen: boolean;
  shopUuid: string;
  week: WeekDay[];
  opening: ShopOpening;
  day: string;
  onChooseDay?: (day: string) => void;
  onClose: () => void;
  onSaved?: (opening: ShopOpening) => void;
}

export function SpecialHoursModal({ isOpen, onClose, onSaved, ...props }: SpecialHoursModalProps) {
  const { shopUuid, day, onChooseDay } = props;
  const { saving, save } = useSave(ToastId.OPENING);

  const close = () => {
    if (!saving) onClose();
  };

  const saveDay = (key: string, change: () => Promise<{ opening: ShopOpening }>, message: string) =>
    void save(key, change, ({ opening }) => {
      onSaved?.(opening);
      onClose();
      return message;
    });

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title={onChooseDay ? 'Add a holiday' : "Change today's timing"}
      subtitle={onChooseDay ? 'Only this day changes. Your other days stay the same.' : showShortDate(day)}
    >
      <SpecialHoursForm
        key={day}
        {...props}
        saving={saving}
        onClose={close}
        onSave={(times) => saveDay('day', () => shopsApi.saveSpecialHours(shopUuid, day, times), `Timing saved for ${onChooseDay ? showShortDate(day) : 'today'}.`)}
        onRemove={() => saveDay('normal', () => shopsApi.removeSpecialHours(shopUuid, day), 'Back to your usual hours.')}
      />
    </Modal>
  );
}

interface SpecialHoursFormProps extends Omit<SpecialHoursModalProps, 'isOpen' | 'onSaved'> {
  saving: string | null;
  onSave: (times: ShopTimes | null) => void;
  onRemove: () => void;
}

function SpecialHoursForm({ shopUuid, week, opening, day, saving, onChooseDay, onClose, onSave, onRemove }: SpecialHoursFormProps) {
  const saved = getDayTimes(day, week, opening.specialDays);
  const normal = getDayTimes(day, week, []);
  const [isClosed, setIsClosed] = useState(saved.isClosed || (!!onChooseDay && !saved.isSpecial));
  const [times, setTimes] = useState(saved.times);
  const isBusy = !!saving;

  function submit() {
    if (!isClosed && !isAllDay(times) && !countOpenHours(times.opensAt, times.closesAt)) return;
    const isSameTimes = times.opensAt === normal.times.opensAt && times.closesAt === normal.times.closesAt;
    const isNormal = isClosed === normal.isClosed && (isClosed || isSameTimes);
    if (!isNormal) return onSave(isClosed ? null : times);
    if (saved.isSpecial) onRemove();
    else onClose();
  }

  return (
    <>
      <ModalBody>
        <div className="grid gap-4">
          {onChooseDay && <SelectField id="day" label="Day" value={day} disabled={isBusy} options={listOtherDays(opening)} onChange={onChooseDay} />}
          <TimeFields times={times} normalTimes={normal.times} isClosed={isClosed} onChange={setTimes} onCloseDay={setIsClosed} />
          {onChooseDay && normal.isClosed && isClosed && <p className="-mt-2 text-[15px] text-muted-foreground">You are already closed every {WEEKDAYS[weekdayOf(day)]}.</p>}
          {saved.isSpecial && (
            <Button variant="link" isBusy={saving === 'normal'} busyText="Saving…" disabled={isBusy} onClick={onRemove} className="-mx-2 -mt-3 justify-self-start">
              Go back to my usual hours
            </Button>
          )}
          {!onChooseDay && (
            <p className="border-t pt-4 text-[15px] text-muted-foreground">
              A holiday, or every week?{' '}
              <Link
                href={`${SHOP_PATHS.shops}/${shopUuid}/details`}
                className="rounded-md font-semibold whitespace-nowrap text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              >
                Go to My shop
              </Link>
            </p>
          )}
        </div>
      </ModalBody>
      <ModalFooter isBusy={isBusy} onCancel={onClose}>
        <Button isBusy={isBusy} busyText="Saving…" onClick={submit}>
          Save
        </Button>
      </ModalFooter>
    </>
  );
}
