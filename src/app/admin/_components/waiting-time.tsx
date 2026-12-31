import { StatusDot } from '@/components/ui/status-dot';
import { LATE_HOURS, ShopStatus } from '@/constants/shop.constants';
import { ADMIN_STATUS_TEXT } from '@/data/admin-shops.data';
import { hoursSince, showTimeSince } from '@/lib/time.utils';

const { dot, timeLabel } = ADMIN_STATUS_TEXT[ShopStatus.PENDING];

export function WaitingTime({ since }: { since: string }) {
  const isLate = hoursSince(since) >= LATE_HOURS;

  return (
    <>
      <StatusDot className={isLate ? 'bg-destructive' : dot} />
      <span suppressHydrationWarning className={isLate ? 'font-semibold' : ''}>
        <span className="lg:sr-only">{timeLabel} </span>
        {showTimeSince(since).replace('Just now', 'under a minute')}
      </span>
    </>
  );
}
