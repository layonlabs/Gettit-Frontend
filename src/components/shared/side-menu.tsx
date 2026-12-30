import Link from 'next/link';
import type { LoggedInUser } from '@/types/auth.types';
import { AccountMenu } from './account-menu';
import { Logo } from './logo';

interface SideMenuProps {
  user?: LoggedInUser;
  home: string;
  homeLabel: string;
  top?: React.ReactNode;
  children: React.ReactNode;
}

export function SideMenu({ user, home, homeLabel, top, children }: SideMenuProps) {
  return (
    <aside className="sticky top-0 z-20 hidden h-dvh flex-col border-r bg-muted px-3.5 pb-3 lg:flex">
      <Link href={home} aria-label={homeLabel} className="flex h-16 shrink-0 items-center rounded-md px-2 -outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
        <Logo />
      </Link>
      {top}
      <div className="min-h-0 flex-1 overflow-y-auto pt-4 pb-4">{children}</div>
      <div className="border-t pt-3">
        <AccountMenu user={user} align="left" isWide />
      </div>
    </aside>
  );
}
