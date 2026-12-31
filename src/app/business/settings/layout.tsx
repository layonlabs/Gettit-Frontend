import { requireShopOwner } from '@/lib/auth-guard';

export default async function SettingsLayout({ children }: { children: React.ReactNode }) {
  await requireShopOwner();
  return children;
}
