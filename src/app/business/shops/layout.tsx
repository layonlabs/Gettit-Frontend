import { requireShopOwner } from '@/lib/auth-guard';

export default async function ShopsLayout({ children }: { children: React.ReactNode }) {
  await requireShopOwner();
  return children;
}
