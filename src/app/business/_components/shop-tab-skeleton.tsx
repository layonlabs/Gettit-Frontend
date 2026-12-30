'use client';

import { usePathname } from 'next/navigation';
import { ShopDetailsSkeleton, ShopOverviewSkeleton, ShopPricesSkeleton, ShopProductsSkeleton } from '@/components/shared/page-skeletons';
import { SHOP_PATHS } from '@/constants/paths.constants';

export function ShopTabSkeleton() {
  const [, tab, product] = usePathname().slice(SHOP_PATHS.shops.length + 1).split('/');

  if (tab === 'products') return product ? <ShopPricesSkeleton /> : <ShopProductsSkeleton />;
  if (tab === 'details') return <ShopDetailsSkeleton />;
  return <ShopOverviewSkeleton />;
}
