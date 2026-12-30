import Link from 'next/link';
import { useState } from 'react';
import { CheckField } from '@/components/shared/check-field';
import { SelectField } from '@/components/shared/select-field';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { useSaveTiming } from '@/hooks/use-save-timing';
import { shopsApi } from '@/lib/api/shops.api';
import { getDayTimes, listOtherDays } from '@/lib/shop-opening.utils';
import { showShortDate } from '@/lib/time.utils';
import type { ShopHours, ShopOpening } from '@/types/shop.types';
import { TimeFields } from './time-fields';

interface SpecialHoursModalProps {
  isOpen: boolean;
  shopUuid: string;
  hours: ShopHours;
  opening: ShopOpening;
  day: string;
  onChooseDay?: (day: string) => void;
  onClose: () => void;
  onSaved?: (opening: ShopOpening) => void;
}

export function SpecialHoursModal({ isOpen, onClose, onSaved, ...props }: SpecialHoursModalProps) {
  const { shopUuid, day, onChooseDay } = props;
  const { saving, save } = useSaveTiming();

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
      title={onChooseDay ? 'Change another day' : "Change today's timing"}
      subtitle={onChooseDay ? 'Such as a festival. Your other days stay the same.' : showShortDate(day)}
    >
      <SpecialHoursForm
        key={day}
        {...props}
        saving={saving}
        onClose={close}
        onSave={(times) => saveDay('day', () => shopsApi.saveSpecialHours(shopUuid, day, times), `Timing saved for ${onChooseDay ? showShortDate(day) : 'today'}.`)}
        onRemove={() => saveDay('normal', () => shopsApi.removeSpecialHours(shopUuid, day), 'Back to your normal timing.')}
      />
    </Modal>
  );
}

interface SpecialHoursFormProps extends Omit<SpecialHoursModalProps, 'isOpen' | 'onSaved'> {
  saving: string | null;
  onSave: (times: Pick<ShopHours, 'opensAt' | 'closesAt'> | null) => void;
  onRemove: () => void;
}

function SpecialHoursForm({ shopUuid, hours, opening, day, saving, onChooseDay, onClose, onSave, onRemove }: SpecialHoursFormProps) {
  const saved = getDayTimes(day, hours, opening.specialDays);
  const [isClosed, setIsClosed] = useState(saved.isClosed);
  const [times, setTimes] = useState(saved.times);
  const isBusy = !!saving;

  return (
    <>
      <ModalBody>
        <div className="grid gap-4">
          {onChooseDay && <SelectField id="day" label="Day" value={day} disabled={isBusy} options={listOtherDays(opening)} onChange={onChooseDay} />}
          <CheckField id="isClosed" isChecked={isClosed} onChange={setIsClosed}>
            Closed all day
          </CheckField>
          {!isClosed && <TimeFields times={times} onChange={setTimes} />}
          {saved.isSpecial && (
            <Button variant="link" className="-ml-2 justify-self-start" isBusy={saving === 'normal'} busyText="Saving…" disabled={isBusy} onClick={onRemove}>
              Go back to normal timing
            </Button>
          )}
          {!onChooseDay && (
            <p className="border-t pt-4 text-[15px] text-muted-foreground">
              Another day, or every week?{' '}
              <Link
                href={`${SHOP_PATHS.shops}/${shopUuid}/details`}
                className="rounded-md font-semibold whitespace-nowrap text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
              >
                Go to Details
              </Link>
            </p>
          )}
        </div>
      </ModalBody>
      <ModalFooter isBusy={isBusy} onCancel={onClose}>
        <Button isBusy={saving === 'day'} busyText="Saving…" disabled={isBusy} onClick={() => onSave(isClosed ? null : times)}>
          Save
        </Button>
      </ModalFooter>
    </>
  );
}
