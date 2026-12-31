import { TriangleAlert } from 'lucide-react';
import { USUAL_OPEN_HOURS } from '@/constants/shop.constants';
import { showCount } from '@/lib/common.utils';
import { countOpenHours, isAllDay } from '@/lib/shop-hours.utils';
import type { ShopTimes } from '@/types/shop.types';

export function TimesNote({ times }: { times: ShopTimes }) {
  const hours = countOpenHours(times.opensAt, times.closesAt);
  if (!hours || isAllDay(times) || (hours >= USUAL_OPEN_HOURS.min && hours <= USUAL_OPEN_HOURS.max)) return null;

  return (
    <p role="status" className="mt-2 flex items-start gap-2.5 rounded-md bg-muted px-4 py-3.5">
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      That&apos;s {showCount(hours, 'hour')} a day. Please check AM and PM.
    </p>
  );
}
