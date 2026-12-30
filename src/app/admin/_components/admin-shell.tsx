'use client';

import { usePathname } from 'next/navigation';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { PageTabs } from '@/components/shared/page-tabs';
import { PhoneBar } from '@/components/shared/phone-bar';
import { SideMenu } from '@/components/shared/side-menu';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { ADMIN_PAGES } from '@/data/admin.data';
import type { LoggedInUser } from '@/types/auth.types';

interface AdminShellProps {
  user?: LoggedInUser;
  shop?: { name?: string };
  children: React.ReactNode;
}

export function AdminShell({ user, shop, children }: AdminShellProps) {
  const pathname = usePathname();
  const items = ADMIN_PAGES.map((page) => ({ ...page, current: pathname === page.href ? ('page' as const) : pathname.startsWith(`${page.href}/`) || undefined }));

  return (
    <div className="min-h-dvh bg-canvas lg:grid lg:grid-cols-[5rem_minmax(0,1fr)]">
      <PhoneBar user={user} role={UserRole.ADMIN} back={shop && { label: 'Shops', href: ADMIN_PATHS.shops }} title={shop?.name} />
      <SideMenu user={user} home={ADMIN_PATHS.shops} homeLabel="Gettit admin" items={items} />
      <div className="min-w-0">
        <Breadcrumbs shopName={shop?.name} />
        <main className={`p-4 lg:p-8 ${shop ? '' : 'max-lg:pb-24'}`}>{children}</main>
      </div>
      {!shop && <PageTabs label="Admin" place="bottom" tabs={ADMIN_PAGES} />}
    </div>
  );
}
