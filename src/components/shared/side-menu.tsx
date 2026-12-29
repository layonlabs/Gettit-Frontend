import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import type { LoggedInUser } from '@/types/auth.types';
import { AccountMenu } from './account-menu';
import { Logo } from './logo';

const FOCUS = 'rounded-md focus-visible:outline-2 focus-visible:outline-ring';

interface SideMenuProps {
  user: LoggedInUser;
  home: string;
  homeLabel: string;
  items: { label: string; icon: LucideIcon; href: string; isCurrentPage: boolean }[];
}

export function SideMenu({ user, home, homeLabel, items }: SideMenuProps) {
  return (
    <aside className="dark sticky top-0 z-20 hidden h-dvh flex-col items-center bg-background pb-4 text-foreground lg:flex">
      <Link href={home} aria-label={homeLabel} className={`grid size-16 shrink-0 place-items-center -outline-offset-4 ${FOCUS}`}>
        <Logo isIconOnly />
      </Link>
      <nav aria-label="Main" className="pt-6">
        {items.map(({ label, icon: Icon, href, isCurrentPage }) => (
          <Link
            key={href}
            href={href}
            aria-current={isCurrentPage ? 'page' : undefined}
            className={`flex size-15 flex-col items-center justify-center gap-1 bg-primary text-xs font-semibold text-primary-foreground ${FOCUS}`}
          >
            <Icon aria-hidden="true" className="size-5" />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto">
        <AccountMenu user={user} align="left" />
      </div>
    </aside>
  );
}
