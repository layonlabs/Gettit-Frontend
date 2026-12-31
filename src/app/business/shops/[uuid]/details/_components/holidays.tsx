import { Plus } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ToastId } from '@/constants/app.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { showTimes } from '@/lib/shop-hours.utils';
import { listOtherDays } from '@/lib/shop-opening.utils';
import { showShortDate } from '@/lib/time.utils';
import type { ShopOpening, WeekDay } from '@/types/shop.types';
import { SpecialHoursModal } from '../../../../_components/special-hours-modal';

interface HolidaysProps {
  shopUuid: string;
  week: WeekDay[];
  opening: ShopOpening;
  canEdit: boolean;
}

export function Holidays({ shopUuid, week, opening, canEdit }: HolidaysProps) {
  const { saving, isRefreshing, save } = useSave(ToastId.OPENING);
  const [day, setDay] = useState<string | null>(null);
  const { specialDays } = opening;
  const days = listOtherDays(opening);
  const firstDay = (days.find(({ value }) => !specialDays.some(({ date }) => date === value)) ?? days[0]).value;

  const remove = (date: string) =>
    void save(
      date,
      () => shopsApi.removeSpecialHours(shopUuid, date),
      () => `${showShortDate(date)} is back to your usual hours.`,
    );

  return (
    <div className="mt-4 border-t pt-3">
      <div className="flex min-h-11 items-center justify-between gap-4">
        <h3 className="font-semibold">Holidays</h3>
        {canEdit && (
          <Button variant="link" className="-mr-2 gap-1.5" onClick={() => setDay(firstDay)}>
            <Plus aria-hidden="true" className="size-4.5" />
            Add holiday
          </Button>
        )}
      </div>
      {specialDays.length === 0 ? (
        <p className="text-[15px] text-muted-foreground">No holidays added.</p>
      ) : (
        <ul>
          {specialDays.map(({ date, opensAt, closesAt }) => (
            <li key={date} className="flex items-center justify-between gap-4 py-1.5">
              <div className="min-w-0">
                <p className="font-medium">{showShortDate(date)}</p>
                <p className="text-[15px] text-muted-foreground">{opensAt && closesAt ? showTimes({ opensAt, closesAt }) : 'Closed all day'}</p>
              </div>
              {canEdit && (
                <Button
                  variant="link"
                  className="-mr-2"
                  aria-label={`Remove ${showShortDate(date)}`}
                  isBusy={saving === date}
                  busyText="Removing…"
                  disabled={!!saving || isRefreshing}
                  onClick={() => remove(date)}
                >
                  Remove
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
      <SpecialHoursModal
        isOpen={!!day}
        shopUuid={shopUuid}
        week={week}
        opening={opening}
        day={day ?? firstDay}
        onChooseDay={setDay}
        onClose={() => setDay(null)}
      />
    </div>
  );
}
