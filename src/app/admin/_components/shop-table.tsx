'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useCallback } from 'react';
import { LoadMore } from '@/components/shared/load-more';
import { StatusDot } from '@/components/ui/status-dot';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { ADMIN_STATUS_TEXT } from '@/data/admin-shops.data';
import { useInfiniteList } from '@/hooks/use-infinite-list';
import { adminApi } from '@/lib/api/admin.api';
import { hoursSince, showDate, showTimeSince } from '@/lib/time.utils';
import type { AdminShopFilters, AdminShopRow } from '@/types/admin-shop.types';
import type { ListPage } from '@/types/list.types';

const COLUMNS = 'lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)_11rem_1.25rem] lg:gap-6';
const LATE_HOURS = 24;

export function ShopTable({ firstPage, filters }: { firstPage: ListPage<AdminShopRow>; filters: AdminShopFilters }) {
  const { status, search } = filters;
  const loadAfter = useCallback(
    async (after: string) => {
      const { shops, hasMore } = await adminApi.shopsAfter({ status, search }, after);
      return { items: shops, hasMore };
    },
    [status, search],
  );
  const { items, more } = useInfiniteList(firstPage, loadAfter);
  const { timeLabel, dot } = ADMIN_STATUS_TEXT[status];
  const isWaiting = status === ShopStatus.PENDING;

  return (
    <>
      <div className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm">
        <div aria-hidden="true" className={`hidden border-b px-6 py-3 text-sm font-medium text-muted-foreground ${COLUMNS}`}>
          <span>Shop</span>
          <span>Owner</span>
          <span>{timeLabel}</span>
        </div>
        <ul className="divide-y">
          {items.map(({ uuid, name, area, city, ownerName, since }) => {
            const isLate = isWaiting && hoursSince(since) >= LATE_HOURS;
            return (
              <li key={uuid}>
                <Link
                  href={`${ADMIN_PATHS.shops}/${uuid}`}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-4 -outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring lg:px-6 ${COLUMNS}`}
                >
                  <span className="min-w-0">
                    <span className="block font-semibold wrap-anywhere">{name}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {area}, {city}
                    </span>
                  </span>
                  <span className="col-start-1 mt-1 truncate text-sm lg:col-auto lg:mt-0 lg:text-base">{ownerName}</span>
                  <span className="col-start-1 mt-1 flex items-center gap-2 text-sm tabular-nums lg:col-auto lg:mt-0 lg:text-base">
                    <StatusDot className={isLate ? 'bg-destructive' : dot} />
                    <span suppressHydrationWarning className={isLate ? 'font-semibold' : ''}>
                      <span className="lg:sr-only">{timeLabel} </span>
                      {isWaiting ? showTimeSince(since).replace('Just now', 'under a minute') : showDate(since)}
                    </span>
                  </span>
                  <ChevronRight aria-hidden="true" className="col-start-2 row-span-3 row-start-1 size-5 text-muted-foreground lg:col-auto lg:row-auto" />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <LoadMore {...more} />
    </>
  );
}
