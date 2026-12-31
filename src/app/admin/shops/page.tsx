import type { Metadata } from 'next';
import { LinkTabs } from '@/components/shared/link-tabs';
import { ShopTableSkeleton } from '@/components/shared/page-skeletons';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { UrlSearchField } from '@/components/shared/url-search-field';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { CHANGES_TAB, SHOP_SEARCH_MAX_LENGTH, ShopStatus } from '@/constants/shop.constants';
import { ADMIN_SHOP_TABS } from '@/data/admin-shops.data';
import { loadShopChanges, loadShops } from '@/lib/admin-shops';
import { requireRole } from '@/lib/auth-guard';
import { showCount } from '@/lib/common.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import type { AdminShopTab } from '@/types/admin-shop.types';
import { AdminShell } from '../_components/admin-shell';
import { ChangeTable } from '../_components/change-table';
import { ShopTable } from '../_components/shop-table';

export const metadata: Metadata = buildPrivateMetadata('Shops');

const readText = (value: string | string[] | undefined) => (typeof value === 'string' ? value.trim().slice(0, SHOP_SEARCH_MAX_LENGTH) : '');

async function loadTable(tab: AdminShopTab, search: string) {
  if (tab === CHANGES_TAB) {
    const { changes, hasMore, counts } = await loadShopChanges(search);
    const key = `${search} ${changes[0]?.uuid} ${counts[tab]}`;
    return { counts, table: changes.length > 0 ? <ChangeTable key={key} firstPage={{ items: changes, hasMore }} search={search} /> : null };
  }
  const { shops, hasMore, counts } = await loadShops({ status: tab, search });
  const key = `${tab} ${search} ${shops[0]?.uuid} ${counts[tab]}`;
  return { counts, table: shops.length > 0 ? <ShopTable key={key} firstPage={{ items: shops, hasMore }} filters={{ status: tab, search }} /> : null };
}

export default async function AdminShopsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireRole(UserRole.ADMIN);
  const query = await searchParams;
  const tab = ADMIN_SHOP_TABS.find(({ key }) => key === query.status) ?? ADMIN_SHOP_TABS[0];
  const search = readText(query.search);
  const { counts, table } = await loadTable(tab.key, search);

  const tabLink = (key: AdminShopTab) => `${ADMIN_PATHS.shops}?${new URLSearchParams({ status: key, ...(search && { search }) })}`;

  function showSummary() {
    if (search) return `Results for “${search}”`;
    const waiting = [
      { count: counts[ShopStatus.PENDING], text: showCount(counts[ShopStatus.PENDING], 'new shop') },
      { count: counts[CHANGES_TAB], text: `${showCount(counts[CHANGES_TAB], 'shop')} with changes` },
    ].filter(({ count }) => count > 0);
    if (waiting.length === 0) return "No shop is waiting. You're all caught up.";
    return `Waiting for you: ${waiting.map(({ text }) => text).join(' and ')}.`;
  }

  return (
    <AdminShell user={user}>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold tracking-tight">Shops</h1>
          <p className="wrap-anywhere text-muted-foreground">{showSummary()}</p>
        </div>
        <UrlSearchField label="Search shops" placeholder="Search shop, owner, phone or area" maxLength={SHOP_SEARCH_MAX_LENGTH} />
      </div>

      <LinkTabs
        label="Shop status"
        tabs={ADMIN_SHOP_TABS.map(({ key, label }) => ({ label, href: tabLink(key), count: counts[key] }))}
        current={tabLink(tab.key)}
        skeleton={<ShopTableSkeleton />}
      >
        {table ?? (
          <div className="overflow-hidden rounded-md bg-card pb-8 text-center text-card-foreground shadow-sm">
            <div className="bg-scene-sky">
              <PrintShopScene className="mx-auto block aspect-4/3 w-full max-w-72 lg:max-w-88" />
            </div>
            <p className="px-6 pt-6 text-lg font-semibold">{search ? 'No shop found' : 'Nothing here right now'}</p>
            <p className="px-6 text-muted-foreground">{search ? 'Check the spelling, or look in the other tabs.' : tab.empty}</p>
          </div>
        )}
      </LinkTabs>
    </AdminShell>
  );
}
