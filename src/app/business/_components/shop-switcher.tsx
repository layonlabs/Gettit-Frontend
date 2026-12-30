'use client';

import { Popover } from '@base-ui/react/popover';
import { ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';
import { Skeleton } from '@/components/shared/skeleton';
import { StatusDot } from '@/components/ui/status-dot';
import { shopsApi } from '@/lib/api/shops.api';
import { getShopLabel } from '@/lib/shop-opening.utils';
import type { ListPage } from '@/types/list.types';
import type { ShopInMenu, ShopRow } from '@/types/shop.types';
import { ShopLetter } from './shop-letter';
import { ShopOptions } from './shop-options';

const BOX = 'flex min-h-15.5 w-full items-center gap-2.5 rounded-md border bg-card px-2.5 text-left text-card-foreground';

export function ShopSwitcher({ shop }: { shop: ShopInMenu }) {
  const { uuid, name, status } = shop;
  const label = status && getShopLabel({ ...shop, status });
  const [isOpen, setIsOpen] = useState(false);
  const [firstPage, setFirstPage] = useState<ListPage<ShopRow> | null>(null);
  const [hasFailed, setHasFailed] = useState(false);

  async function load() {
    setHasFailed(false);
    try {
      setFirstPage(await shopsApi.list());
    } catch {
      setHasFailed(true);
    }
  }

  function toggle(willOpen: boolean) {
    setIsOpen(willOpen);
    if (willOpen && !firstPage) void load();
  }

  if (!name || !label) {
    return (
      <div className={BOX}>
        <Skeleton className="size-9 shrink-0" />
        <span className="grid flex-1 gap-1.5">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-3 w-16" />
        </span>
      </div>
    );
  }

  return (
    <Popover.Root open={isOpen} onOpenChange={toggle}>
      <Popover.Trigger className={`${BOX} cursor-pointer hover:border-input focus-visible:outline-2 focus-visible:outline-ring data-popup-open:border-input`}>
        <ShopLetter name={name} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[15px] leading-snug font-semibold">{name}</span>
          <span className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
            <StatusDot className={label.dot} />
            {label.label}
          </span>
          <span className="sr-only">Change shop</span>
        </span>
        <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Positioner sideOffset={6} align="start" className="z-50">
          <Popover.Popup
            aria-label="Your shops"
            className="flex max-h-[min(26rem,var(--available-height))] w-72 flex-col rounded-md border bg-card text-card-foreground shadow-xl outline-none"
          >
            <ShopOptions firstPage={firstPage} hasFailed={hasFailed} openUuid={uuid} onRetry={() => void load()} onChoose={() => setIsOpen(false)} />
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  );
}
