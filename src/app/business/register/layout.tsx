import { requireShopOwner } from '@/lib/auth-guard';

export default async function RegisterLayout({ children }: { children: React.ReactNode }) {
  await requireShopOwner();
  return children;
}
