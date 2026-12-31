'use client';

import { MapPin, Pencil, Phone } from 'lucide-react';
import { useState } from 'react';
import { SpotMap } from '@/components/address/spot-map';
import { PencilButton } from '@/components/shared/pencil-button';
import { ShopStatus } from '@/constants/shop.constants';
import { joinFilled } from '@/lib/common.utils';
import { showMobile } from '@/lib/phone.utils';
import type { ChangeSide, ShopAddress, ShopChange, ShopDetails } from '@/types/shop.types';
import { AddressModal } from './address-modal';
import { ChangeNote } from './change-note';
import { PhoneModal } from './phone-modal';

const showAddress = ({ addressLine1, addressLine2, area, city, pincode }: ShopAddress) => joinFilled([addressLine1, addressLine2, area, `${city} ${pincode}`]);

function compareAddresses(now: ShopAddress, next: ShopAddress) {
  const hasMoved = now.latitude !== next.latitude || now.longitude !== next.longitude;
  const toSide = (address: ShopAddress): ChangeSide => ({ value: showAddress(address), spot: hasMoved ? address : undefined });
  return { now: toSide(now), next: toSide(next) };
}

interface FindUsProps {
  shopUuid: string;
  details: ShopDetails;
  change?: ShopChange;
  canEdit: boolean;
}

export function FindUs({ shopUuid, details, change, canEdit }: FindUsProps) {
  const [changing, setChanging] = useState<'address' | 'phone' | null>(null);
  const { latitude, longitude, phone } = details;
  const newAddress = change?.newAddress;
  const isRejected = change?.status === ShopStatus.REJECTED;
  const close = () => setChanging(null);

  return (
    <section aria-labelledby="place-title">
      <h2 id="place-title" className="flex min-h-11 items-center text-xl font-semibold tracking-tight">
        Find us
      </h2>
      <SpotMap key={`${latitude},${longitude}`} latitude={latitude} longitude={longitude} className="mt-1.5 h-56 overflow-hidden rounded-md sm:h-80" />
      <dl className="mt-3 grid gap-1">
        <div className={`flex min-h-11 gap-3 ${newAddress ? 'items-start py-2.5' : 'items-center'}`}>
          <dt className={newAddress ? 'pt-0.5' : ''}>
            <MapPin aria-hidden="true" className="size-5 text-muted-foreground" />
            <span className="sr-only">Address</span>
          </dt>
          <dd className="min-w-0 flex-1 wrap-anywhere">
            {showAddress(details)}
            {newAddress && (
              <div>
                <ChangeNote
                  shopUuid={shopUuid}
                  change={change}
                  field="address"
                  {...compareAddresses(details, newAddress)}
                  canEdit={canEdit}
                  onTryAgain={() => setChanging('address')}
                />
              </div>
            )}
          </dd>
          {canEdit && !newAddress && <PencilButton label="Change address" icon={Pencil} onClick={() => setChanging('address')} />}
        </div>
        <div className="flex min-h-11 items-center gap-3">
          <dt>
            <Phone aria-hidden="true" className="size-5 text-muted-foreground" />
            <span className="sr-only">Phone</span>
          </dt>
          <dd className="min-w-0 flex-1 tabular-nums">{showMobile(phone)}</dd>
          {canEdit && <PencilButton label="Change phone" icon={Pencil} onClick={() => setChanging('phone')} />}
        </div>
      </dl>
      <AddressModal isOpen={changing === 'address'} shopUuid={shopUuid} address={(isRejected && newAddress) || details} onClose={close} />
      <PhoneModal isOpen={changing === 'phone'} shopUuid={shopUuid} onClose={close} />
    </section>
  );
}
