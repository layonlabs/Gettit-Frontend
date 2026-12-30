'use client';

import type { LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const STYLES = {
  bottom: {
    nav: 'fixed inset-x-0 bottom-0 z-20 flex border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden',
    link: 'group flex min-h-15 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-medium text-muted-foreground -outline-offset-4 aria-[current]:font-semibold aria-[current]:text-foreground',
    icon: 'rounded-full px-4 py-1 group-aria-[current]:bg-secondary group-aria-[current]:text-secondary-foreground',
  },
  side: {
    nav: 'grid gap-1',
    link: 'flex h-11 items-center gap-3 rounded-md px-3 font-medium text-muted-foreground hover:text-foreground aria-[current]:bg-background aria-[current]:font-semibold aria-[current]:text-foreground aria-[current]:shadow-sm',
    icon: '',
  },
};

interface PageTabsProps {
  label: string;
  tabs: { label: string; icon: LucideIcon; href: string }[];
  place: keyof typeof STYLES;
}

export function PageTabs({ label: navLabel, tabs, place }: PageTabsProps) {
  const pathname = usePathname();
  const { nav, link, icon } = STYLES[place];
  const [open] = tabs.filter(({ href }) => `${pathname}/`.startsWith(`${href}/`)).sort((a, b) => b.href.length - a.href.length);

  return (
    <nav aria-label={navLabel} className={nav}>
      {tabs.map(({ label, icon: Icon, href }) => (
        <Link key={href} href={href} aria-current={href !== open?.href ? undefined : pathname === href ? 'page' : true} className={`focus-visible:outline-2 focus-visible:outline-ring ${link}`}>
          <span className={icon}>
            <Icon aria-hidden="true" className="size-5" />
          </span>
          {label}
        </Link>
      ))}
    </nav>
  );
}
