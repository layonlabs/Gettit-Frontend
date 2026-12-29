import { redirect } from 'next/navigation';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { requireRole } from '@/lib/auth-guard';

export default async function AdminPage() {
  await requireRole(UserRole.ADMIN);
  redirect(ADMIN_PATHS.shops);
}
