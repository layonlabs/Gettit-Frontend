import type { Metadata } from 'next';
import Link from 'next/link';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { UrlSearchField } from '@/components/shared/url-search-field';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { SHOP_SEARCH_MAX_LENGTH, ShopStatus } from '@/constants/shop.constants';
import { ADMIN_SHOP_TABS, ADMIN_STATUS_TEXT } from '@/data/admin-shops.data';
import { loadShops } from '@/lib/admin-shops';
import { requireRole } from '@/lib/auth-guard';
import { showCount } from '@/lib/common.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { AdminShell } from '../_components/admin-shell';
import { ShopTable } from '../_components/shop-table';

export const metadata: Metadata = buildPrivateMetadata('Shops');

const readText = (value: string | string[] | undefined) => (typeof value === 'string' ? value.trim().slice(0, SHOP_SEARCH_MAX_LENGTH) : '');

export default async function AdminShopsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireRole(UserRole.ADMIN);
  const query = await searchParams;
  const status = ADMIN_SHOP_TABS.find((tab) => tab === query.status) ?? ShopStatus.PENDING;
  const search = readText(query.search);
  const { shops, hasMore, counts } = await loadShops({ status, search });
  const waiting = counts[ShopStatus.PENDING];

  function showSummary() {
    if (search) return `Results for “${search}”`;
    if (waiting === 0) return "No shop is waiting. You're all caught up.";
    return `${showCount(waiting, 'shop')} ${waiting === 1 ? 'is' : 'are'} waiting for you.`;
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

      <nav aria-label="Shop status" className="mt-5 flex overflow-x-auto border-b border-input/40 sm:gap-1">
        {ADMIN_SHOP_TABS.map((tab) => (
          <Link
            key={tab}
            href={`${ADMIN_PATHS.shops}?${new URLSearchParams({ status: tab, ...(search && { search }) })}`}
            aria-current={tab === status ? 'page' : undefined}
            className="flex min-h-11 items-center justify-center gap-1.5 border-b-2 border-transparent px-1 text-[15px] font-medium whitespace-nowrap text-muted-foreground -outline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:border-primary aria-[current=page]:font-semibold aria-[current=page]:text-foreground max-[360px]:gap-1 max-[360px]:text-sm max-sm:flex-1 sm:gap-2 sm:px-3 sm:text-base"
          >
            {ADMIN_STATUS_TEXT[tab].label}
            <span className="rounded-full bg-card px-2 text-sm text-card-foreground tabular-nums max-[360px]:px-1.5 max-[360px]:text-xs">{counts[tab]}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-5">
        {shops.length > 0 ? (
          <ShopTable key={`${status} ${search} ${shops[0].uuid} ${counts[status]}`} firstPage={{ items: shops, hasMore }} filters={{ status, search }} />
        ) : (
          <div className="overflow-hidden rounded-md bg-card pb-8 text-center text-card-foreground shadow-sm">
            <div className="bg-scene-sky">
              <PrintShopScene className="mx-auto block aspect-4/3 w-full max-w-72 lg:max-w-88" />
            </div>
            <p className="px-6 pt-6 text-lg font-semibold">{search ? 'No shop found' : 'Nothing here right now'}</p>
            <p className="px-6 text-muted-foreground">{search ? 'Check the spelling, or look in the other tabs.' : ADMIN_STATUS_TEXT[status].empty}</p>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
