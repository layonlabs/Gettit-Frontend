'use client';

import { useParams, usePathname } from 'next/navigation';
import { MyShopsSkeleton, ShopDetailsSkeleton, ShopOverviewSkeleton, ShopProductsSkeleton } from '@/components/shared/page-skeletons';
import { ShopShell } from '../_components/shop-shell';

export default function ShopsLoading() {
  const { uuid } = useParams<{ uuid?: string }>();
  const page = usePathname().split('/').at(-1);

  if (!uuid) {
    return (
      <ShopShell>
        <MyShopsSkeleton />
      </ShopShell>
    );
  }
  return <ShopShell shop={{ uuid }}>{page === 'products' ? <ShopProductsSkeleton /> : page === 'details' ? <ShopDetailsSkeleton /> : <ShopOverviewSkeleton />}</ShopShell>;
}
