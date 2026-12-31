'use client';

import { Camera, ExternalLink, MapPin, TriangleAlert } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ChangeCompare } from '@/components/shared/change-compare';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { ADDRESS_REASONS, NAME_REASONS } from '@/data/admin-shops.data';
import { useSave } from '@/hooks/use-save';
import { adminApi } from '@/lib/api/admin.api';
import { compareAddresses, googleMapsLink, showDistance, streetViewLink } from '@/lib/location.utils';
import { showMobile } from '@/lib/phone.utils';
import { showDateTime } from '@/lib/time.utils';
import type { AdminShop, AdminShopChange, ShopChoice } from '@/types/admin-shop.types';
import type { ShopPhoto, ShopRow } from '@/types/shop.types';
import { RejectForm } from './reject-form';
import { ReviewPhotos } from './review-photos';

const CARD = 'rounded-md bg-card text-card-foreground shadow-sm';
const LINK = 'inline-flex min-h-11 items-center gap-1.5 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring';

interface ChangeReviewProps {
  shop: AdminShop;
  waiting: AdminShopChange[];
  photos: ShopPhoto[];
  sameNameShops: ShopRow[];
}

export function ChangeReview({ shop, waiting, photos, sameNameShops }: ChangeReviewProps) {
  const warned = waiting.find(({ newName }) => newName) ?? waiting[0];

  return waiting.map((change) => (
    <ChangeCard key={change.uuid} shop={shop} change={change} photos={photos} sameNameShops={change === warned ? sameNameShops : []} />
  ));
}

interface ChangeCardProps extends Omit<ChangeReviewProps, 'waiting'> {
  change: AdminShopChange;
}

function ChangeCard({ shop, change, photos, sameNameShops }: ChangeCardProps) {
  const router = useRouter();
  const [open, setOpen] = useState<ShopChoice['decision'] | null>(null);
  const { saving, isRefreshing, save } = useSave(ToastId.DECISION);
  const { uuid, newName, newAddress, createdAt } = change;
  const field = newAddress ? 'address' : 'name';
  const { now, next } = newAddress ? compareAddresses(shop, newAddress) : { now: { value: shop.name }, next: { value: newName ?? '' } };
  const isSameText = now.value === next.value;
  const newValue = isSameText ? 'Only the pin moved' : next.value;
  const titleId = `new-${field}`;

  const close = () => {
    if (!saving) setOpen(null);
  };

  async function decide(choice: ShopChoice) {
    const isSaved = await save(
      uuid,
      () => adminApi.decideChange(shop.uuid, uuid, choice),
      () => {
        setOpen(null);
        return `New ${field} ${choice.decision}.`;
      },
    );
    if (!isSaved) router.refresh();
  }

  return (
    <section aria-labelledby={titleId} className={CARD}>
      <div className="p-5 lg:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4">
          <h2 id={titleId} className="text-lg font-semibold">
            New {field}
          </h2>
          <p className="text-[15px] text-muted-foreground">Sent {showDateTime(createdAt)}</p>
        </div>
        <ChangeCompare now={now} next={next} nextTitle="After you approve" isLarge />

        <div className="mt-5 grid gap-3 border-t pt-4">
          {sameNameShops.length > 0 && (
            <div className="flex gap-2.5">
              <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
              <p className="min-w-0 wrap-anywhere">
                <span className="font-semibold">Another shop has this name at the same PIN code:</span>{' '}
                {sameNameShops.map(({ uuid: otherUuid, name, area }, index) => (
                  <span key={otherUuid}>
                    {index > 0 && '; '}
                    <Link
                      href={`${ADMIN_PATHS.shops}/${otherUuid}`}
                      className="font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                    >
                      {name}, {area}
                    </Link>
                  </span>
                ))}
              </p>
            </div>
          )}
          {newAddress ? (
            <div>
              {next.spot && (
                <p className="flex gap-2.5">
                  <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
                  {isSameText
                    ? `The words are the same. Only the pin moved, by ${showDistance(shop, newAddress)}.`
                    : `The new pin is ${showDistance(shop, newAddress)} from the old one.`}
                </p>
              )}
              <div className="flex flex-wrap gap-x-6 text-[15px]">
                <a href={streetViewLink(newAddress)} target="_blank" rel="noreferrer" className={LINK}>
                  Street View of the new place
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
                <a href={googleMapsLink(newAddress)} target="_blank" rel="noreferrer" className={LINK}>
                  Google Maps
                  <ExternalLink aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          ) : photos.length > 0 ? (
            <div>
              <h3 className="font-semibold">Check the shop board</h3>
              <p className="text-[15px] text-muted-foreground">The new name should be on it. Tap a photo to see it large.</p>
              <ReviewPhotos shopUuid={shop.uuid} photos={photos} canRemove={false} />
            </div>
          ) : (
            <p className="flex gap-2.5">
              <Camera aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 wrap-anywhere">
                This shop has no photos. Call {shop.owner.name} on{' '}
                <a
                  href={`tel:${shop.phone}`}
                  className="font-medium whitespace-nowrap underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {showMobile(shop.phone)}
                </a>{' '}
                to check.
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 border-t px-5 py-4 sm:flex sm:justify-end lg:px-6">
        <Button variant="outline" disabled={isRefreshing} className="h-11! sm:min-w-28" onClick={() => setOpen(ShopStatus.REJECTED)}>
          Reject
        </Button>
        <Button disabled={isRefreshing} className="h-11! sm:min-w-28" onClick={() => setOpen(ShopStatus.APPROVED)}>
          Approve
        </Button>
      </div>

      <Modal isOpen={open === ShopStatus.APPROVED} onClose={close} title={`Approve this new ${field}?`} subtitle={newValue}>
        <ModalBody>
          <p>{isSameText ? 'Customers will be sent to the new pin right away.' : `Customers will see the new ${field} right away.`}</p>
        </ModalBody>
        <ModalFooter isBusy={!!saving} onCancel={close}>
          <Button isBusy={!!saving} busyText="Approving…" onClick={() => void decide({ decision: ShopStatus.APPROVED })}>
            Approve
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={open === ShopStatus.REJECTED} onClose={close} title={`Reject this new ${field}?`} subtitle={newValue} staysOnOutsideTap>
        <RejectForm
          reasons={newAddress ? ADDRESS_REASONS : NAME_REASONS}
          note={`The shop owner will see this message. The shop stays approved with its old ${field}.`}
          isBusy={!!saving}
          onReject={(reason) => void decide({ decision: ShopStatus.REJECTED, reason })}
          onCancel={close}
        />
      </Modal>
    </section>
  );
}
