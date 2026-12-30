import { AdminProductsSkeleton } from '@/components/shared/page-skeletons';
import { AdminShell } from '../_components/admin-shell';

export default function AdminProductsLoading() {
  return (
    <AdminShell>
      <AdminProductsSkeleton />
    </AdminShell>
  );
}
