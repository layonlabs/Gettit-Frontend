import { Clock, TriangleAlert } from 'lucide-react';
import { useState } from 'react';
import { SpotMap } from '@/components/address/spot-map';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { showDate } from '@/lib/time.utils';
import type { ChangeSide, ShopChange } from '@/types/shop.types';

interface ChangeNoteProps {
  shopUuid: string;
  change: ShopChange;
  field: 'name' | 'address';
  now: ChangeSide;
  next: ChangeSide;
  canEdit: boolean;
  onTryAgain: () => void;
}

export function ChangeNote({ shopUuid, change, field, now, next, canEdit, onTryAgain }: ChangeNoteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const { saving, isRefreshing, save } = useSave(ToastId.SHOP_DETAILS);

  if (change.status === ShopStatus.REJECTED) {
    return (
      <p className="mt-1.5 flex max-w-[70ch] gap-2 text-[15px]">
        <TriangleAlert aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-destructive" />
        <span className="min-w-0 wrap-anywhere">
          <b className="font-semibold">{next.value === now.value ? `Your new ${field}` : next.value}</b> was not approved. Reason: {change.rejectionReason}{' '}
          {canEdit && (
            <Button variant="link" className="-my-2.5 px-0! font-semibold" onClick={onTryAgain}>
              Try again
            </Button>
          )}
        </span>
      </p>
    );
  }

  const close = () => {
    if (!saving) setIsOpen(false);
  };

  const cancel = () =>
    void save(
      change.uuid,
      () => shopsApi.cancelChange(shopUuid, change.uuid),
      () => {
        setIsOpen(false);
        return 'Change cancelled.';
      },
    );

  return (
    <>
      <Button
        variant="link"
        disabled={isRefreshing}
        className="gap-1.5 px-0! text-[15px] whitespace-nowrap text-muted-foreground! decoration-input hover:text-foreground!"
        onClick={() => setIsOpen(true)}
      >
        <Clock aria-hidden="true" className="size-4.5 shrink-0" />
        New {field} being checked
      </Button>
      <Modal isOpen={isOpen} onClose={close} title={`New ${field}`} subtitle={`Sent on ${showDate(change.createdAt)}`}>
        <ModalBody>
          <dl className="grid grid-cols-2 gap-4">
            <Side title="Customers see now" side={now} />
            <Side title="After we approve" side={next} isNew />
          </dl>
          <p className="mt-5 text-[15px] text-muted-foreground">We&apos;re checking it. Your shop stays approved, and nothing else changes.</p>
        </ModalBody>
        {canEdit && (
          <ModalFooter cancelText="Cancel change" cancelBusyText="Cancelling…" isBusy={!!saving} onCancel={cancel}>
            <Button disabled={!!saving} onClick={close}>
              OK
            </Button>
          </ModalFooter>
        )}
      </Modal>
    </>
  );
}

function Side({ title, side: { value, spot }, isNew = false }: { title: string; side: ChangeSide; isNew?: boolean }) {
  return (
    <div className="min-w-0">
      <dt className="text-sm text-muted-foreground">{title}</dt>
      <dd className={`mt-1.5 wrap-anywhere ${isNew ? 'font-semibold' : ''}`}>
        {spot && <SpotMap latitude={spot.latitude} longitude={spot.longitude} hasZoom={false} className="mb-2 h-32 overflow-hidden rounded-md sm:h-40" />}
        {value}
      </dd>
    </div>
  );
}
