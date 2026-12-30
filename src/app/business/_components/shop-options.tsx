import { Check, Store } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LoadMore } from '@/components/shared/load-more';
import { Skeleton } from '@/components/shared/skeleton';
import { Button } from '@/components/ui/button';
import { StatusDot } from '@/components/ui/status-dot';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_STATUS_TEXT, SHOP_TABS } from '@/data/shops.data';
import { useInfiniteList } from '@/hooks/use-infinite-list';
import { shopsApi } from '@/lib/api/shops.api';
import type { ListPage } from '@/types/list.types';
import type { ShopRow } from '@/types/shop.types';
import { ShopLetter } from './shop-letter';

const ROW = 'flex min-h-14 items-center gap-2.5 rounded-sm px-2 py-1.5';
const LINK = 'hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring';

interface ShopOptionsProps {
  firstPage: ListPage<ShopRow> | null;
  hasFailed: boolean;
  openUuid: string;
  onRetry: () => void;
  onChoose: () => void;
}

export function ShopOptions({ firstPage, hasFailed, openUuid, onRetry, onChoose }: ShopOptionsProps) {
  return (
    <>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5">
        {firstPage ? (
          <ShopLinks firstPage={firstPage} openUuid={openUuid} onChoose={onChoose} />
        ) : hasFailed ? (
          <div role="alert" className="px-2 py-1.5">
            <p>We couldn&apos;t load your shops.</p>
            <Button variant="link" className="-ml-2" onClick={onRetry}>
              Try again
            </Button>
          </div>
        ) : (
          <ShopLinksSkeleton />
        )}
      </div>
      <div className="border-t p-1.5">
        <Link href={SHOP_PATHS.shops} onClick={onChoose} className={`flex min-h-11 items-center gap-3 rounded-sm px-3 font-medium ${LINK}`}>
          <Store aria-hidden="true" className="size-4.5 shrink-0" />
          See all shops
        </Link>
      </div>
    </>
  );
}

function ShopLinks({ firstPage, openUuid, onChoose }: { firstPage: ListPage<ShopRow> } & Pick<ShopOptionsProps, 'openUuid' | 'onChoose'>) {
  const { items, more } = useInfiniteList(firstPage, shopsApi.list);
  const pathname = usePathname();
  const tab = SHOP_TABS.find(({ path }) => path && `${pathname}/`.startsWith(`${SHOP_PATHS.shops}/${openUuid}${path}/`))?.path ?? '';

  return (
    <>
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
        {items.map(({ uuid, name, area, status }) => {
          const { label, dot } = SHOP_STATUS_TEXT[status];
          return (
            <li key={uuid}>
              <Link href={`${SHOP_PATHS.shops}/${uuid}${tab}`} onClick={onChoose} aria-current={uuid === openUuid || undefined} className={`${ROW} ${LINK} aria-[current]:bg-muted`}>
                <ShopLetter name={name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] leading-snug font-semibold">{name}</span>
                  <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                    <StatusDot className={dot} />
                    <span className="shrink-0">{label}</span>
                    <span className="truncate">{area}</span>
                  </span>
                </span>
                {uuid === openUuid && <Check aria-hidden="true" className="size-4.5 shrink-0" />}
              </Link>
            </li>
          );
        })}
      </ul>
      <LoadMore {...more} />
    </>
  );
}

function ShopLinksSkeleton() {
  return (
    <div role="status" aria-label="Loading your shops">
      {[1, 2, 3].map((row) => (
        <div key={row} className={ROW}>
          <Skeleton className="size-9 shrink-0" />
          <span className="grid flex-1 gap-1.5">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-3 w-24" />
          </span>
        </div>
      ))}
    </div>
  );
}
