import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PhoneBar } from '@/components/shared/phone-bar';
import { SideMenu } from '@/components/shared/side-menu';
import { UserRole } from '@/constants/auth.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import type { LoggedInUser } from '@/types/auth.types';
import type { ShopInMenu } from '@/types/shop.types';
import { ShopSwitcher } from './shop-switcher';
import { ShopTabs } from './shop-tabs';

interface ShopShellProps {
  user?: LoggedInUser;
  shop?: ShopInMenu;
  children: React.ReactNode;
}

export function ShopShell({ user, shop, children }: ShopShellProps) {
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15.5rem_minmax(0,1fr)]">
      <PhoneBar user={user} role={UserRole.SHOP} back={shop && { label: 'Shops', href: SHOP_PATHS.shops }} title={shop?.name} />
      <SideMenu user={user} home={SHOP_PATHS.shops} homeLabel="Gettit for shops" top={shop && <ShopSwitcher shop={shop} />}>
        <ShopTabs uuid={shop?.uuid} place="side" />
      </SideMenu>
      <div className="min-w-0">
        <Breadcrumbs shop={shop} className="mx-auto w-full max-w-7xl px-10 xl:px-13" />
        <main data-waiting={shop?.opening === null || undefined} className={`mx-auto w-full max-w-7xl min-w-0 p-4 lg:px-10 lg:py-8 xl:px-13 ${shop ? 'max-lg:pb-24' : ''}`}>{children}</main>
      </div>
      {shop && <ShopTabs uuid={shop.uuid} place="bottom" />}
    </div>
  );
}
