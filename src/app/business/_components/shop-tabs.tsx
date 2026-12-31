'use client';

import { PageTabs } from '@/components/shared/page-tabs';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ACCOUNT_TABS, SHOP_TABS } from '@/data/shops.data';

export function ShopTabs({ uuid, place }: { uuid?: string; place: React.ComponentProps<typeof PageTabs>['place'] }) {
  const tabs = uuid ? SHOP_TABS.map(({ label, icon, path }) => ({ label, icon, href: `${SHOP_PATHS.shops}/${uuid}${path}` })) : ACCOUNT_TABS;
  return <PageTabs label={uuid ? 'Shop' : 'Account'} place={place} tabs={tabs} />;
}
