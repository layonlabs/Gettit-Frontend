import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { StatusDot } from '@/components/ui/status-dot';
import type { ShopStatus } from '@/constants/shop.constants';
import { ShopFront } from '@/components/shared/shop-front';

interface ShopTileProps {
  href: string;
  name: string;
  place: string;
  status: ShopStatus | null;
  label: string;
  dot: string;
  note: string;
}

export function ShopTile({ href, name, place, status, label, dot, note }: ShopTileProps) {
  return (
    <Link
      href={href}
      className="flex h-full overflow-hidden rounded-md bg-card text-card-foreground shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:flex-col"
    >
      <ShopFront status={status} isClose className="w-28 shrink-0 sm:h-32 sm:w-full" />
      <div className="flex min-w-0 flex-1 flex-col px-3.5 py-3 sm:p-4">
        <p className="flex items-center gap-1.5 text-[13px] font-medium">
          <StatusDot className={dot} />
          {label}
        </p>
        <p className="mt-0.5 line-clamp-2 leading-snug font-semibold wrap-anywhere">{name}</p>
        <p className="truncate text-sm text-muted-foreground">{place}</p>
        <p className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm font-medium">
          {note}
          <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
        </p>
      </div>
    </Link>
  );
}
