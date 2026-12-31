'use client';

import { useState } from 'react';
import { ShopFront } from '@/components/shared/shop-front';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useRefreshAt } from '@/hooks/use-refresh-at';
import { ToastId } from '@/constants/app.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { showTimes } from '@/lib/shop-hours.utils';
import { describeOpening, getDayTimes } from '@/lib/shop-opening.utils';
import type { MyShop, ShopOpening } from '@/types/shop.types';
import { NavyBox } from './navy-box';
import { SpecialHoursModal } from './special-hours-modal';

interface OpeningBoxProps {
  shop: Pick<MyShop, 'uuid' | 'name' | 'status' | 'week'>;
  opening: ShopOpening;
  canEdit: boolean;
}

export function OpeningBox({ shop, opening: loaded, canEdit }: OpeningBoxProps) {
  const [saved, setSaved] = useState({ loaded, opening: loaded });
  const [isChanging, setIsChanging] = useState(false);
  const { saving, save } = useSave(ToastId.OPENING);

  const opening = saved.loaded === loaded ? saved.opening : loaded;
  const { isAccepting, isOpen, today, workingDay, specialDays } = opening;
  const isSwitchOn = saving === 'orders' ? !isAccepting : isAccepting;
  const todayTimes = getDayTimes(workingDay, shop.week, specialDays);
  const { title, text } = describeOpening(opening);
  useRefreshAt(opening.closesAt ?? opening.opensAt);
  useRefreshAt(`${today}T24:00:00+05:30`);

  const showSaved = (next: ShopOpening) => setSaved({ loaded, opening: next });

  const switchOrders = () =>
    save('orders', () => shopsApi.switchOrders(shop.uuid, !isAccepting), ({ opening: next }) => {
      showSaved(next);
      return `Accept orders is ${next.isAccepting ? 'on' : 'off'}.`;
    });

  return (
    <NavyBox label="Shop timing and orders" picture={<ShopFront name={shop.name} status={shop.status} isOpen={isOpen} className="h-40 w-full sm:h-auto" />}>
      <h2 className="text-[26px] leading-tight font-semibold tracking-tight lg:text-[32px]">{title}</h2>
      <p className="mt-1">{text}</p>

      <div className="mt-5 w-full max-w-md divide-y divide-foreground/15 rounded-md bg-foreground/8 px-4">
        <div className="flex min-h-15 items-center gap-3">
          <span className="flex-1 font-semibold">Accept orders</span>
          <span aria-hidden="true" className="text-[15px] font-semibold">
            {isSwitchOn ? 'ON' : 'OFF'}
          </span>
          <Switch label="Accept orders" isOn={isSwitchOn} isBusy={saving === 'orders'} disabled={!canEdit} onSwitch={() => void switchOrders()} />
        </div>
        <div className="flex min-h-15 items-center gap-3 py-2">
          <p className="min-w-0 flex-1">
            <span className="block text-sm text-muted-foreground">Today</span>
            {todayTimes.isClosed ? 'Closed' : showTimes(todayTimes.times)}
          </p>
          {canEdit && (
            <Button variant="link" className="-mr-2" aria-label="Change today's timing" onClick={() => setIsChanging(true)}>
              Change
            </Button>
          )}
        </div>
      </div>

      <SpecialHoursModal isOpen={isChanging} shopUuid={shop.uuid} week={shop.week} opening={opening} day={workingDay} onClose={() => setIsChanging(false)} onSaved={showSaved} />
    </NavyBox>
  );
}
