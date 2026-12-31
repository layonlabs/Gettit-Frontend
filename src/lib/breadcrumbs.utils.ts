import { ADMIN_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { ADMIN_PAGES } from '@/data/admin.data';
import { ACCOUNT_TABS, SHOP_LIST_TAB, SHOP_TABS } from '@/data/shops.data';
import type { ShopInMenu } from '@/types/shop.types';
import type { Breadcrumb } from '@/types/ui.types';

function buildAdminBreadcrumbs(pathname: string, shopName?: string): Breadcrumb[] {
  const list = ADMIN_PAGES.find(({ href }) => pathname.startsWith(href)) ?? ADMIN_PAGES[0];
  return shopName ? [list, { label: shopName, href: pathname }] : [list];
}

function buildShopBreadcrumbs(pathname: string, shop?: Partial<Pick<ShopInMenu, 'uuid' | 'name'>>): Breadcrumb[] {
  if (!shop?.name) return [ACCOUNT_TABS.find(({ href }) => href === pathname) ?? SHOP_LIST_TAB];
  const home = `${SHOP_PATHS.shops}/${shop.uuid}`;
  const tab = SHOP_TABS.find(({ path }) => path && pathname.startsWith(home + path));
  const tabHref = home + (tab?.path ?? '');

  return [
    SHOP_LIST_TAB,
    { label: shop.name, href: home },
    ...(tab ? [{ label: tab.label, href: tabHref }] : []),
    ...(tab && pathname !== tabHref ? [{ label: 'Prices', href: pathname }] : []),
  ];
}

export const buildBreadcrumbs = (pathname: string, shop?: Partial<Pick<ShopInMenu, 'uuid' | 'name'>>) =>
  pathname.startsWith(ADMIN_PATHS.home) ? buildAdminBreadcrumbs(pathname, shop?.name) : buildShopBreadcrumbs(pathname, shop);
