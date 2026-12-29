'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ShopFront } from '@/components/shared/shop-front';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { SHOP_CHANGED_CODE, ShopStatus } from '@/constants/shop.constants';
import { APPROVAL_NOTES } from '@/data/admin-shops.data';
import { adminApi } from '@/lib/api/admin.api';
import { ApiClientError } from '@/lib/api/fetcher';
import type { AdminShop, ShopChoice } from '@/types/admin-shop.types';
import { RejectForm } from './reject-form';

const DECISION_TOAST_ID = 'decision';

export function DecisionActions({ shop: { uuid, name, area, city, submittedAt } }: { shop: AdminShop }) {
  const router = useRouter();
  const place = `${area}, ${city}`;
  const [open, setOpen] = useState<ShopChoice['decision'] | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  const close = () => {
    if (!isBusy) setOpen(null);
  };

  async function save(choice: ShopChoice) {
    setIsBusy(true);
    try {
      await adminApi.decideShop(uuid, { ...choice, submittedAt });
      toast.success(`${name} is ${choice.decision}.`, { id: DECISION_TOAST_ID });
      router.push(ADMIN_PATHS.shops);
    } catch (failure) {
      toast.error(failure instanceof Error ? failure.message : REQUEST_FAILED_ERROR, { id: DECISION_TOAST_ID });
      setIsBusy(false);
      if (failure instanceof ApiClientError && failure.code === SHOP_CHANGED_CODE) setOpen(null);
      router.refresh();
    }
  }

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-3 border-t bg-card px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:static lg:z-auto lg:flex lg:shrink-0 lg:border-0 lg:bg-transparent lg:p-0">
        <Button variant="outline" onClick={() => setOpen(ShopStatus.REJECTED)} className="bg-card lg:h-11!">
          Reject
        </Button>
        <Button onClick={() => setOpen(ShopStatus.APPROVED)} className="lg:h-11!">
          Approve
        </Button>
      </div>

      <Modal
        isOpen={open === ShopStatus.APPROVED}
        onClose={close}
        title="Approve this shop?"
        subtitle={place}
        picture={<ShopFront name={name} status={ShopStatus.APPROVED} className="h-44 w-full shrink-0 sm:h-52" />}
      >
        <ModalBody>
          <p className="font-semibold wrap-anywhere">{name}</p>
          <ul className="mt-2 grid gap-2 text-muted-foreground">
            {APPROVAL_NOTES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex gap-2.5">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" className="bg-card" disabled={isBusy} onClick={close}>
            Cancel
          </Button>
          <Button isBusy={isBusy} busyText="Approving…" onClick={() => void save({ decision: ShopStatus.APPROVED })}>
            Approve
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={open === ShopStatus.REJECTED} onClose={close} title="Reject this shop?" subtitle={name}>
        <RejectForm isBusy={isBusy} onReject={(reason) => void save({ decision: ShopStatus.REJECTED, reason })} onCancel={close} />
      </Modal>
    </>
  );
}
