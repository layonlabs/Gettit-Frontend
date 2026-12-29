import { ChevronLeft, Store } from 'lucide-react';
import Link from 'next/link';
import { AccountMenu } from '@/components/shared/account-menu';
import { Logo } from '@/components/shared/logo';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import type { LoggedInUser } from '@/types/auth.types';
import type { MyShop } from '@/types/shop.types';
import { ShopBreadcrumbs } from './shop-breadcrumbs';
import { ShopTabs } from './shop-tabs';

const FOCUS = 'rounded-md focus-visible:outline-2 focus-visible:outline-ring';

interface ShopShellProps {
  user: LoggedInUser;
  shop?: MyShop;
  children: React.ReactNode;
}

export function ShopShell({ user, shop, children }: ShopShellProps) {
  return (
    <div className={`min-h-dvh bg-canvas lg:grid ${shop ? 'lg:grid-cols-[5rem_14rem_minmax(0,1fr)]' : 'lg:grid-cols-[5rem_minmax(0,1fr)]'}`}>
      <header className={`sticky top-0 z-20 h-14 items-center gap-2 border-b bg-background px-5 lg:hidden ${shop ? 'grid grid-cols-[1fr_minmax(0,auto)_1fr]' : 'flex'}`}>
        {shop ? (
          <>
            <Link href={SHOP_PATHS.shops} className={`-ml-1.5 flex min-h-11 items-center justify-self-start pr-2 text-[15px] font-medium text-muted-foreground ${FOCUS}`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
              Shops
            </Link>
            <p className="truncate font-semibold">{shop.name}</p>
          </>
        ) : (
          <>
            <Logo />
            <span className="text-muted-foreground">for shops</span>
          </>
        )}
        <div className="ml-auto justify-self-end">
          <AccountMenu user={user} />
        </div>
      </header>

      <aside className="dark sticky top-0 z-20 hidden h-dvh flex-col items-center bg-background pb-4 text-foreground lg:flex">
        <Link href={SHOP_PATHS.shops} aria-label="Gettit for shops" className={`grid size-16 shrink-0 place-items-center -outline-offset-4 ${FOCUS}`}>
          <Logo isIconOnly />
        </Link>
        <nav aria-label="Main" className="pt-6">
          <Link
            href={SHOP_PATHS.shops}
            aria-current={shop ? undefined : 'page'}
            className={`flex size-15 flex-col items-center justify-center gap-1 bg-primary text-xs font-semibold text-primary-foreground ${FOCUS}`}
          >
            <Store aria-hidden="true" className="size-5" />
            Shops
          </Link>
        </nav>
        <div className="mt-auto">
          <AccountMenu user={user} align="left" />
        </div>
      </aside>

      {shop && (
        <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-card text-card-foreground lg:flex">
          <div className="flex h-16 shrink-0 flex-col justify-center border-b px-5">
            <p className="truncate font-semibold">{shop.name}</p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <span aria-hidden="true" className={`size-2 rounded-full ${SHOP_STATUS_TEXT[shop.status].dot}`} />
              {SHOP_STATUS_TEXT[shop.status].label}
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pt-6">
            <ShopTabs uuid={shop.uuid} place="side" />
          </div>
        </aside>
      )}

      <div className="min-w-0">
        <ShopBreadcrumbs shop={shop} />
        <main className={`p-4 lg:p-8 ${shop ? 'pb-24' : ''}`}>{children}</main>
      </div>
      {shop && <ShopTabs uuid={shop.uuid} place="bottom" />}
    </div>
  );
}
