'use client';

import { PageTabs } from '@/components/shared/page-tabs';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_TABS } from '@/data/shops.data';

export function ShopTabs({ uuid, place }: { uuid: string; place: React.ComponentProps<typeof PageTabs>['place'] }) {
  return <PageTabs label="Shop" place={place} tabs={SHOP_TABS.map(({ label, icon, path }) => ({ label, icon, href: `${SHOP_PATHS.shops}/${uuid}${path}` }))} />;
}
