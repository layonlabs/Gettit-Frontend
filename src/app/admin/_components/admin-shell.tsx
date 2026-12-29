import { Store } from 'lucide-react';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PhoneBar } from '@/components/shared/phone-bar';
import { SideMenu } from '@/components/shared/side-menu';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import type { LoggedInUser } from '@/types/auth.types';

interface AdminShellProps {
  user: LoggedInUser;
  shop?: { name: string };
  children: React.ReactNode;
}

export function AdminShell({ user, shop, children }: AdminShellProps) {
  const shops = { label: 'Shops', href: ADMIN_PATHS.shops };

  return (
    <div className="min-h-dvh bg-canvas lg:grid lg:grid-cols-[5rem_minmax(0,1fr)]">
      <PhoneBar user={user} back={shop && shops} title={shop?.name} />
      <SideMenu user={user} home={ADMIN_PATHS.shops} homeLabel="Gettit admin" items={[{ ...shops, icon: Store, isCurrentPage: !shop }]} />
      <div className="min-w-0">
        <Breadcrumbs shopName={shop?.name} />
        <main className="p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
