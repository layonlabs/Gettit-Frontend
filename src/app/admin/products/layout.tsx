import { UserRole } from '@/constants/auth.constants';
import { requireRole } from '@/lib/auth-guard';

export default async function AdminProductsLayout({ children }: { children: React.ReactNode }) {
  await requireRole(UserRole.ADMIN);
  return children;
}
