import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ShopDraftStep } from '@/constants/shop.constants';
import { useSaveTiming } from '@/hooks/use-save-timing';
import { shopsApi } from '@/lib/api/shops.api';
import type { ShopHours } from '@/types/shop.types';
import { hoursSchema } from '@/validators/shop.validators';
import { HoursFields } from '../../../../_components/hours-fields';

interface HoursModalProps {
  isOpen: boolean;
  shopUuid: string;
  hours: ShopHours;
  onClose: () => void;
}

export function HoursModal({ isOpen, shopUuid, hours, onClose }: HoursModalProps) {
  const { saving, save } = useSaveTiming();
  const isSaving = !!saving;

  const close = () => {
    if (!isSaving) onClose();
  };

  const saveHours = (changed: ShopHours) =>
    void save('hours', () => shopsApi.saveStep(shopUuid, ShopDraftStep.HOURS, changed), () => {
      onClose();
      return 'Shop timing saved.';
    });

  return (
    <Modal isOpen={isOpen} onClose={close} title="Change normal timing" subtitle="For every week, until you change it.">
      <HoursForm saved={hours} isSaving={isSaving} onClose={close} onSave={saveHours} />
    </Modal>
  );
}

interface HoursFormProps {
  saved: ShopHours;
  isSaving: boolean;
  onClose: () => void;
  onSave: (hours: ShopHours) => void;
}

function HoursForm({ saved: { opensAt, closesAt, closedDays }, isSaving, onClose, onSave }: HoursFormProps) {
  const [hours, setHours] = useState<ShopHours>({ opensAt, closesAt, closedDays });

  return (
    <>
      <ModalBody>
        <div className="grid gap-4">
          <HoursFields hours={hours} onChange={(changes) => setHours((current) => ({ ...current, ...changes }))} />
        </div>
      </ModalBody>
      <ModalFooter isBusy={isSaving} onCancel={onClose}>
        <Button isBusy={isSaving} busyText="Saving…" onClick={() => hoursSchema.safeParse(hours).success && onSave(hours)}>
          Save
        </Button>
      </ModalFooter>
    </>
  );
}
