import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { appConfig } from '@/config/app.config';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { loadMyShops } from '@/lib/my-shops';
import { ShopDraftCard } from '../_components/shop-draft-card';
import { ShopList } from '../_components/shop-list';
import { ShopShell } from '../_components/shop-shell';

export const metadata: Metadata = {
  title: `Your shops | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function ShopsPage() {
  const user = await requireShopOwner();
  const { shops, draft } = await loadMyShops();
  if (shops.length === 0 && !draft) redirect(SHOP_PATHS.register);

  return <ShopShell user={user}>{draft && shops.length === 0 ? <ShopDraftCard draft={draft} /> : <ShopList shops={shops} draft={draft} ownerName={user.name ?? ''} />}</ShopShell>;
}
