import { ADMIN_PAGES } from '@/data/admin.data';
import type { Breadcrumb } from '@/types/ui.types';

export function buildBreadcrumbs(pathname: string, shopName?: string): Breadcrumb[] {
  const list = ADMIN_PAGES.find(({ href }) => pathname.startsWith(href)) ?? ADMIN_PAGES[0];
  return shopName ? [list, { label: shopName, href: pathname }] : [list];
}
