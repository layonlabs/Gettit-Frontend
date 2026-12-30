'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { showDays, showTimes } from '@/lib/shop-hours.utils';
import { listOtherDays, showSpecialDay } from '@/lib/shop-opening.utils';
import type { MyShop } from '@/types/shop.types';
import { SpecialHoursModal } from '../../../../_components/special-hours-modal';
import { HoursModal } from './hours-modal';

interface ShopTimingProps {
  shop: Pick<MyShop, 'uuid' | 'opensAt' | 'closesAt' | 'closedDays' | 'opening'>;
  canEdit: boolean;
}

export function ShopTiming({ shop, canEdit }: ShopTimingProps) {
  const { uuid, closedDays, opening } = shop;

  return (
    <section className="mt-7">
      <h2 className="text-xl font-semibold tracking-tight">Shop timing</h2>
      <div className="mt-4 divide-y rounded-md border bg-card px-5 text-card-foreground">
        <TimingRow label="Every week" action={canEdit && <NormalTiming shop={shop} />}>
          <p className="font-medium">{showTimes(shop)}</p>
          <p>{closedDays.length ? `Closed on ${showDays(closedDays)}` : 'Open every day'}</p>
        </TimingRow>
        {opening && <OtherDays shopUuid={uuid} hours={shop} opening={opening} canEdit={canEdit} />}
      </div>
    </section>
  );
}

function NormalTiming({ shop }: Pick<ShopTimingProps, 'shop'>) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" className="h-11! px-4!" onClick={() => setIsOpen(true)}>
        Change normal timing
      </Button>
      <HoursModal isOpen={isOpen} shopUuid={shop.uuid} hours={shop} onClose={() => setIsOpen(false)} />
    </>
  );
}

interface OtherDaysProps {
  shopUuid: string;
  hours: ShopTimingProps['shop'];
  opening: NonNullable<MyShop['opening']>;
  canEdit: boolean;
}

function OtherDays({ shopUuid, hours, opening, canEdit }: OtherDaysProps) {
  const firstDay = listOtherDays(opening)[0].value;
  const [day, setDay] = useState(firstDay);
  const [isOpen, setIsOpen] = useState(false);
  const changed = opening.specialDays.filter(({ date }) => date !== opening.workingDay);

  function openDay(chosen: string) {
    setDay(chosen);
    setIsOpen(true);
  }

  return (
    <TimingRow
      label="Other days"
      action={
        canEdit && (
          <Button variant="outline" className="h-11! px-4!" onClick={() => openDay(firstDay)}>
            Change another day
          </Button>
        )
      }
    >
      {changed.length === 0 ? (
        <p>Festivals, or any day with a different timing.</p>
      ) : (
        <ul>
          {changed.map((special) => (
            <li key={special.date} className="flex flex-wrap items-center gap-x-2 font-medium">
              {showSpecialDay(special)}
              {canEdit && (
                <Button variant="link" aria-label={`Change ${showSpecialDay(special)}`} onClick={() => openDay(special.date)}>
                  Change
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
      <SpecialHoursModal isOpen={isOpen} shopUuid={shopUuid} hours={hours} opening={opening} day={day} onChooseDay={setDay} onClose={() => setIsOpen(false)} />
    </TimingRow>
  );
}

function TimingRow({ label, action, children }: { label: string; action: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-4">
      <div className="min-w-0 flex-[1_1_12rem]">
        <h3 className="text-sm text-muted-foreground">{label}</h3>
        {children}
      </div>
      {action}
    </div>
  );
}
