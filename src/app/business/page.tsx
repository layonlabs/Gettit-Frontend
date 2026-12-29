import type { Metadata } from 'next';
import { headers } from 'next/headers';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { AppHeader } from '@/components/shared/app-header';
import { buttonStyle } from '@/components/ui/button';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { shopsServerApi } from '@/lib/api/shops-server.api';
import { requireRole } from '@/lib/auth-guard';
import { ShopDraftCard } from './_components/shop-draft-card';
import { ShopList } from './_components/shop-list';
import { ShopWaiting } from './_components/shop-waiting';

export const metadata: Metadata = {
  title: `Your shop | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function ShopHomePage() {
  const user = await requireRole(UserRole.SHOP);
  const { shops, draft } = await shopsServerApi.list(await headers());
  if (shops.length === 0 && !draft) redirect(SHOP_PATHS.register);

  const isOnlyWaiting = shops.length === 1 && shops[0].status === ShopStatus.PENDING;
  const isCentred = isOnlyWaiting || shops.length === 0;

  return (
    <div className="min-h-dvh">
      <AppHeader />
      <main className="mx-auto max-w-6xl px-5 py-8 lg:py-12">
        {isOnlyWaiting && <ShopWaiting shop={shops[0]} ownerName={user.name ?? ''} />}
        {!isOnlyWaiting && shops.length > 0 && <ShopList shops={shops} />}
        <div className={isCentred ? 'mx-auto mt-4 max-w-115' : 'mt-10'}>
          {draft ? (
            <ShopDraftCard draft={draft} isOnlyShop={shops.length === 0} />
          ) : (
            <Link href={SHOP_PATHS.register} className={buttonStyle('outline')}>
              Add another shop
            </Link>
          )}
        </div>
      </main>
    </div>
  );
}
