import { Store } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PhoneBar } from '@/components/shared/phone-bar';
import { SideMenu } from '@/components/shared/side-menu';
import { StatusDot } from '@/components/ui/status-dot';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import type { LoggedInUser } from '@/types/auth.types';
import type { MyShop } from '@/types/shop.types';
import { ShopTabs } from './shop-tabs';

interface ShopShellProps {
  user: LoggedInUser;
  shop?: MyShop;
  children: React.ReactNode;
}

export function ShopShell({ user, shop, children }: ShopShellProps) {
  return (
    <div className={`min-h-dvh bg-canvas lg:grid ${shop ? 'lg:grid-cols-[5rem_14rem_minmax(0,1fr)]' : 'lg:grid-cols-[5rem_minmax(0,1fr)]'}`}>
      <PhoneBar user={user} back={shop && { label: 'Shops', href: SHOP_PATHS.shops }} title={shop?.name} />
      <SideMenu user={user} home={SHOP_PATHS.shops} homeLabel="Gettit for shops" items={[{ label: 'Shops', icon: Store, href: SHOP_PATHS.shops, isCurrentPage: !shop }]} />

      {shop && (
        <aside className="sticky top-0 hidden h-dvh flex-col border-r bg-card text-card-foreground lg:flex">
          <div className="flex h-16 shrink-0 flex-col justify-center border-b px-5">
            <p className="truncate font-semibold">{shop.name}</p>
            <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <StatusDot className={SHOP_STATUS_TEXT[shop.status].dot} />
              {SHOP_STATUS_TEXT[shop.status].label}
            </p>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-3 pt-6">
            <ShopTabs uuid={shop.uuid} place="side" />
          </div>
        </aside>
      )}

      <div className="min-w-0">
        <Breadcrumbs shopName={shop?.name} />
        <main className={`p-4 lg:p-8 ${shop ? 'pb-24' : ''}`}>{children}</main>
      </div>
      {shop && <ShopTabs uuid={shop.uuid} place="bottom" />}
    </div>
  );
}
