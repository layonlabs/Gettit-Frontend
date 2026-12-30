'use client';

import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { buildBreadcrumbs } from '@/lib/breadcrumbs.utils';
import type { ShopInMenu } from '@/types/shop.types';

interface BreadcrumbsProps {
  shop?: Partial<Pick<ShopInMenu, 'uuid' | 'name'>>;
  className?: string;
}

export function Breadcrumbs({ shop, className = 'px-8' }: BreadcrumbsProps) {
  const crumbs = buildBreadcrumbs(usePathname(), shop);

  return (
    <nav aria-label="Breadcrumb" className="sticky top-0 z-10 hidden h-16 items-center border-b bg-card text-card-foreground lg:flex">
      <ol className={`flex min-w-0 items-center gap-2 text-[15px] ${className}`}>
        {crumbs.map(({ label, href, icon: Icon = ChevronRight }, index) => {
          return (
            <li key={href} className="flex min-w-0 items-center gap-2">
              <Icon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
              {index === crumbs.length - 1 ? (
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
