'use client';

import { ChevronRight, Store } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_TABS } from '@/data/shops.data';
import type { MyShop } from '@/types/shop.types';

export function ShopBreadcrumbs({ shop }: { shop?: MyShop }) {
  const pathname = usePathname();
  const shopPath = shop && `${SHOP_PATHS.shops}/${shop.uuid}`;
  const tab = SHOP_TABS.find(({ path }) => path && pathname === `${shopPath}${path}`);
  const crumbs = [
    { label: 'Your shops', href: SHOP_PATHS.shops },
    ...(shop && shopPath ? [{ label: shop.name, href: shopPath }] : []),
    ...(tab ? [{ label: tab.label, href: pathname }] : []),
  ];

  return (
    <nav aria-label="Breadcrumb" className="sticky top-0 z-10 hidden h-16 items-center border-b bg-card px-8 text-card-foreground lg:flex">
      <ol className="flex min-w-0 items-center gap-2 text-[15px]">
        {crumbs.map(({ label, href }, index) => {
          const isLast = index === crumbs.length - 1;
          return (
            <li key={href + index} className="flex min-w-0 items-center gap-2">
              {index === 0 ? (
                <Store aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
              ) : (
                <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              )}
              {isLast ? (
                <span aria-current="page" className="truncate font-semibold">
                  {label}
                </span>
              ) : (
                <Link
                  href={href}
                  className="truncate rounded-sm py-2 text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
