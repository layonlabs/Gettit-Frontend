import { redirect } from 'next/navigation';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { loadMyShops } from '@/lib/my-shops';

export default async function ShopHomePage() {
  await requireShopOwner();
  const { shops, hasMore, draft } = await loadMyShops();
  if (shops.length === 0 && !draft) redirect(SHOP_PATHS.register);
  if (shops.length === 1 && !hasMore && !draft) redirect(`${SHOP_PATHS.shops}/${shops[0].uuid}`);
  redirect(SHOP_PATHS.shops);
}
