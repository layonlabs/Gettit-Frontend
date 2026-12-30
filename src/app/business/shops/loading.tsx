'use client';

import { useParams } from 'next/navigation';
import { MyShopsSkeleton } from '@/components/shared/page-skeletons';
import { ShopShell } from '../_components/shop-shell';
import { ShopTabSkeleton } from '../_components/shop-tab-skeleton';

export default function ShopsLoading() {
  const { uuid } = useParams<{ uuid?: string }>();

  return <ShopShell shop={uuid ? { uuid } : undefined}>{uuid ? <ShopTabSkeleton /> : <MyShopsSkeleton />}</ShopShell>;
}
