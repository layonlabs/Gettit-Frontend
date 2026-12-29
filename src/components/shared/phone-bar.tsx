import { ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import { AREA_LABELS } from '@/data/auth.data';
import type { LoggedInUser } from '@/types/auth.types';
import { AccountMenu } from './account-menu';
import { Logo } from './logo';

interface PhoneBarProps {
  user: LoggedInUser;
  back?: { label: string; href: string };
  title?: string;
}

export function PhoneBar({ user, back, title }: PhoneBarProps) {
  return (
    <header className={`sticky top-0 z-20 h-14 items-center gap-2 border-b bg-background px-5 lg:hidden ${back ? 'grid grid-cols-[1fr_minmax(0,auto)_1fr]' : 'flex'}`}>
      {back ? (
        <>
          <Link
            href={back.href}
            className="-ml-1.5 flex min-h-11 items-center justify-self-start rounded-md pr-2 text-[15px] font-medium text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <ChevronLeft aria-hidden="true" className="size-5" />
            {back.label}
          </Link>
          <p className="truncate font-semibold">{title}</p>
        </>
      ) : (
        <>
          <Logo />
          <span className="text-muted-foreground">{AREA_LABELS[user.role]}</span>
        </>
      )}
      <div className="ml-auto justify-self-end">
        <AccountMenu user={user} />
      </div>
    </header>
  );
}
