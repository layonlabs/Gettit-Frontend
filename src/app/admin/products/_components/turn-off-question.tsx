import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ModalBody, ModalFooter } from '@/components/ui/modal';
import { Spinner } from '@/components/ui/spinner';
import { TURN_OFF_NOTES } from '@/data/admin-products.data';
import { adminApi } from '@/lib/api/admin.api';
import { showCount } from '@/lib/common.utils';
import type { NewChoice } from '@/types/product.types';

interface TurnOffQuestionProps {
  uuid: string;
  choice: NewChoice;
  isBusy: boolean;
  onTurnOff: () => void;
  onCancel: () => void;
}

function showShops(shopCount: number | null) {
  if (shopCount === null) return "We couldn't check how many shops offer it now.";
  if (shopCount === 0) return 'No shop offers it right now.';
  return `${showCount(shopCount, 'shop')} ${shopCount === 1 ? 'offers' : 'offer'} it right now.`;
}

export function TurnOffQuestion({ uuid, choice: { option, name }, isBusy, onTurnOff, onCancel }: TurnOffQuestionProps) {
  const [shopCount, setShopCount] = useState<number | null>();
  const isChecking = shopCount === undefined;

  useEffect(() => {
    let isOpen = true;
    adminApi.shopsOffering(uuid, { option, name }).then(
      (answer) => isOpen && setShopCount(answer.shopCount),
      () => isOpen && setShopCount(null),
    );
    return () => {
      isOpen = false;
    };
  }, [uuid, option, name]);

  return (
    <>
      <ModalBody>
        <p role="status" className="flex min-h-12 items-center gap-2.5 rounded-md bg-muted px-4 py-3 font-semibold">
          {isChecking && <Spinner className="size-4.5" />}
          {isChecking ? 'Checking how many shops offer it…' : showShops(shopCount)}
        </p>
        <ul className="mt-4 grid gap-2.5">
          {TURN_OFF_NOTES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-2.5">
              <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              {text}
            </li>
          ))}
        </ul>
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" className="bg-card" disabled={isBusy} onClick={onCancel}>
          Cancel
        </Button>
        <Button variant="danger" disabled={isChecking} isBusy={isBusy} busyText="Turning off…" onClick={onTurnOff}>
          Turn off
        </Button>
      </ModalFooter>
    </>
  );
}
