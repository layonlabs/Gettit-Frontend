'use client';

import { useParams } from 'next/navigation';
import { AdminShopSkeleton, AdminShopsSkeleton } from '@/components/shared/page-skeletons';
import { AdminShell } from '../_components/admin-shell';

export default function AdminShopsLoading() {
  const { uuid } = useParams<{ uuid?: string }>();

  return <AdminShell shop={uuid ? {} : undefined}>{uuid ? <AdminShopSkeleton /> : <AdminShopsSkeleton />}</AdminShell>;
}
