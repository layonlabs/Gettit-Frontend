import { requireShopOwner } from '@/lib/auth-guard';
import { requireMyShop } from '@/lib/my-shops';
import { ShopShell } from '../../_components/shop-shell';

interface ShopLayoutProps {
  children: React.ReactNode;
  params: Promise<{ uuid: string }>;
}

export default async function ShopLayout({ children, params }: ShopLayoutProps) {
  const user = await requireShopOwner();
  const shop = await requireMyShop((await params).uuid);

  return (
    <ShopShell user={user} shop={shop}>
      {children}
    </ShopShell>
  );
}
