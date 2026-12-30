'use client';

import { PageTabs } from '@/components/shared/page-tabs';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_LIST_TAB, SHOP_TABS } from '@/data/shops.data';

export function ShopTabs({ uuid, place }: { uuid?: string; place: React.ComponentProps<typeof PageTabs>['place'] }) {
  const tabs = uuid ? SHOP_TABS.map(({ label, icon, path }) => ({ label, icon, href: `${SHOP_PATHS.shops}/${uuid}${path}` })) : [SHOP_LIST_TAB];
  return <PageTabs label="Shop" place={place} tabs={tabs} />;
}
