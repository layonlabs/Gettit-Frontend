'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useCallback } from 'react';
import { LoadMore } from '@/components/shared/load-more';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { useInfiniteList } from '@/hooks/use-infinite-list';
import { adminApi } from '@/lib/api/admin.api';
import { showAddress } from '@/lib/location.utils';
import type { AdminChangeRow } from '@/types/admin-shop.types';
import type { ListPage } from '@/types/list.types';
import { WaitingTime } from './waiting-time';

const COLUMNS = 'lg:grid lg:grid-cols-[minmax(0,1.3fr)_minmax(0,2fr)_11rem_1.25rem] lg:gap-6';

function describeChange({ newName, newAddress, hasSameWords }: AdminChangeRow): { title: string; text: string } {
  const address = newAddress && (hasSameWords ? 'Only the pin moved' : showAddress(newAddress));
  if (newName && address) return { title: 'Name and address', text: `${newName} · ${address}` };
  return newName ? { title: 'Name', text: newName } : { title: 'Address', text: address ?? '' };
}

export function ChangeTable({ firstPage, search }: { firstPage: ListPage<AdminChangeRow>; search: string }) {
  const loadAfter = useCallback(
    async (after: string) => {
      const { changes, hasMore } = await adminApi.changesAfter(search, after);
      return { items: changes, hasMore };
    },
    [search],
  );
  const { items, more } = useInfiniteList(firstPage, loadAfter);

  return (
    <>
      <div className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm">
        <div aria-hidden="true" className={`hidden border-b px-6 py-3 text-sm font-medium text-muted-foreground ${COLUMNS}`}>
          <span>Shop</span>
          <span>Wants to change</span>
          <span>Waiting for</span>
        </div>
        <ul className="divide-y">
          {items.map((change) => {
            const { uuid, shop, since } = change;
            const { title, text } = describeChange(change);
            return (
              <li key={uuid}>
                <Link
                  href={`${ADMIN_PATHS.shops}/${shop.uuid}`}
                  className={`grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 px-4 py-4 -outline-offset-2 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring lg:px-6 ${COLUMNS}`}
                >
                  <span className="min-w-0">
                    <span className="block font-semibold wrap-anywhere">{shop.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">
                      {shop.area}, {shop.city}
                    </span>
                  </span>
                  <span className="col-start-1 mt-2 min-w-0 lg:col-auto lg:mt-0">
                    <span className="block font-medium">{title}</span>
                    <span className="line-clamp-2 text-sm wrap-anywhere text-muted-foreground">{text}</span>
                  </span>
                  <span className="col-start-1 mt-2 flex items-center gap-2 text-sm tabular-nums lg:col-auto lg:mt-0 lg:text-base">
                    <WaitingTime since={since} />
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
