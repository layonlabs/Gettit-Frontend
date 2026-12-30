import { Store } from 'lucide-react';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ADMIN_PAGES } from '@/data/admin.data';
import { SHOP_TABS } from '@/data/shops.data';
import type { Breadcrumb } from '@/types/ui.types';

export function buildBreadcrumbs(pathname: string, shopName?: string): Breadcrumb[] {
  const list = ADMIN_PAGES.find(({ href }) => pathname.startsWith(href)) ?? { label: 'Your shops', href: SHOP_PATHS.shops, icon: Store };
  if (!shopName) return [list];

  const [uuid] = pathname.slice(list.href.length + 1).split('/');
  const shop = { label: shopName, href: `${list.href}/${uuid}` };
  const tab = SHOP_TABS.find(({ path }) => path && pathname === `${shop.href}${path}`);
  return tab ? [list, shop, { label: tab.label, href: pathname }] : [list, shop];
}
