import { ADMIN_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_TABS } from '@/data/shops.data';
import type { Breadcrumb } from '@/types/ui.types';

export function buildBreadcrumbs(pathname: string, shopName?: string): Breadcrumb[] {
  const list = pathname.startsWith(ADMIN_PATHS.shops) ? { label: 'Shops', href: ADMIN_PATHS.shops } : { label: 'Your shops', href: SHOP_PATHS.shops };
  if (!shopName) return [list];

  const [uuid] = pathname.slice(list.href.length + 1).split('/');
  const shop = { label: shopName, href: `${list.href}/${uuid}` };
  const tab = SHOP_TABS.find(({ path }) => path && pathname === `${shop.href}${path}`);
  return tab ? [list, shop, { label: tab.label, href: pathname }] : [list, shop];
}
