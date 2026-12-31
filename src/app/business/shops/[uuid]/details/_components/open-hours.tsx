'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { PencilButton } from '@/components/shared/pencil-button';
import { Modal } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { ShopDraftStep, WEEKDAYS } from '@/constants/shop.constants';
import { useRefreshAt } from '@/hooks/use-refresh-at';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { listWeek, showTimes } from '@/lib/shop-hours.utils';
import { getDayTimes } from '@/lib/shop-opening.utils';
import { weekdayOf } from '@/lib/time.utils';
import type { MyShop, WeekDay } from '@/types/shop.types';
import { Holidays } from './holidays';
import { HoursEditor } from './hours-editor';

interface OpenHoursProps {
  shop: Pick<MyShop, 'uuid' | 'week' | 'opening'>;
  canEdit: boolean;
}

export function OpenHours({ shop, canEdit }: OpenHoursProps) {
  const { uuid, week, opening } = shop;
  const [isChanging, setIsChanging] = useState(false);
  const { saving, save } = useSave(ToastId.OPENING);
  const today = opening && { weekday: weekdayOf(opening.workingDay), ...getDayTimes(opening.workingDay, week, opening.specialDays) };
  useRefreshAt(opening && (opening.closesAt ?? opening.opensAt));
  useRefreshAt(opening && `${opening.today}T24:00:00+05:30`);

  const close = () => {
    if (!saving) setIsChanging(false);
  };

  function saveHours(changed: WeekDay[]) {
    const change = () => shopsApi.saveStep(uuid, ShopDraftStep.HOURS, { week: changed });
    void save('hours', change, () => {
      setIsChanging(false);
      return 'Open hours saved.';
    });
  }

  return (
    <section aria-labelledby="hours-title">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <h2 id="hours-title" className="text-xl font-semibold tracking-tight">
          Open hours
        </h2>
        {canEdit && <PencilButton label="Change open hours" icon={Pencil} onClick={() => setIsChanging(true)} />}
      </div>
      <ul className="mt-1.5 tabular-nums">
        {listWeek(week).map((day) => {
          const isToday = day.weekday === today?.weekday;
          const { isClosed, times } = isToday ? today : day;
          return (
            <li key={day.weekday} className={`flex justify-between gap-4 py-1.5 ${isToday ? 'font-semibold' : isClosed ? 'text-muted-foreground' : ''}`}>
              <span>
                {WEEKDAYS[day.weekday]}
                {isToday && ' (today)'}
              </span>
              <span className="text-right">
                {isClosed ? 'Closed' : showTimes(times)}
                {isToday && today.isSpecial && <span className="block text-sm font-normal text-muted-foreground">Only today</span>}
              </span>
            </li>
          );
        })}
      </ul>
      {opening && <Holidays shopUuid={uuid} week={week} opening={opening} canEdit={canEdit} />}
      <Modal isOpen={isChanging} onClose={close} title="Open hours" subtitle="Tick the days you are open." staysOnOutsideTap>
        <HoursEditor saved={week} isSaving={!!saving} onCancel={close} onSave={saveHours} />
      </Modal>
    </section>
  );
}
