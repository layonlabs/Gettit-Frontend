import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { loadMyShops } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { ShopDraftCard } from '../_components/shop-draft-card';
import { ShopList } from '../_components/shop-list';
import { ShopShell } from '../_components/shop-shell';

export const metadata: Metadata = buildPrivateMetadata('Your shops');

export default async function ShopsPage() {
  const user = await requireShopOwner();
  const { shops, hasMore, toFix, draft } = await loadMyShops();
  if (shops.length === 0 && !draft) redirect(SHOP_PATHS.register);

  return <ShopShell user={user}>{draft && shops.length === 0 ? <ShopDraftCard draft={draft} /> : <ShopList firstPage={{ items: shops, hasMore }} toFix={toFix} draft={draft} ownerName={user.name ?? ''} />}</ShopShell>;
}
