'use client';

import { usePathname } from 'next/navigation';
import { ShopDetailsSkeleton, ShopOverviewSkeleton, ShopProductsSkeleton } from '@/components/shared/page-skeletons';

export function ShopTabSkeleton() {
  const tab = usePathname().split('/').at(-1);

  if (tab === 'products') return <ShopProductsSkeleton />;
  if (tab === 'details') return <ShopDetailsSkeleton />;
  return <ShopOverviewSkeleton />;
}
