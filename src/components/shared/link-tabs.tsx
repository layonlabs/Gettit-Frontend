'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { startTransition, useEffect, useOptimistic, useRef } from 'react';

interface LinkTabsProps {
  label: string;
  tabs: { label: string; href: string; icon?: React.ReactNode; count?: number }[];
  current: string;
  end?: React.ReactNode;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}

export function LinkTabs({ label: navLabel, tabs, current, end, skeleton, children }: LinkTabsProps) {
  const router = useRouter();
  const [open, setOpen] = useOptimistic(current);

  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const tab = nav.current?.querySelector<HTMLElement>('[aria-current=page]');
    if (nav.current && tab) nav.current.scrollLeft = tab.offsetLeft - (nav.current.clientWidth - tab.offsetWidth) / 2;
  }, []);

  function openTab(event: React.MouseEvent, href: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (href === open) return;
    startTransition(() => {
      setOpen(href);
      router.push(href, { scroll: false });
    });
  }

  return (
    <>
      <nav ref={nav} aria-label={navLabel} className="relative mt-5 flex overflow-x-auto border-b border-input/40 sm:gap-1">
        {tabs.map(({ label, href, icon, count }) => (
          <Link
            key={href}
            href={href}
            onClick={(event) => openTab(event, href)}
            aria-current={href === open ? 'page' : undefined}
            className="flex min-h-11 items-center justify-center gap-1.5 border-b-2 border-transparent px-1 text-[15px] font-medium whitespace-nowrap text-muted-foreground -outline-offset-2 hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-[current=page]:border-primary aria-[current=page]:font-semibold aria-[current=page]:text-foreground max-[360px]:gap-1 max-[360px]:text-sm max-sm:flex-1 sm:gap-2 sm:px-3 sm:text-base"
          >
            {icon}
            {label}
            {count !== undefined && (
              <span className="rounded-full bg-card px-2 text-sm text-card-foreground tabular-nums max-[360px]:px-1.5 max-[360px]:text-xs">{count}</span>
            )}
          </Link>
        ))}
        {end}
      </nav>
      <div className="mt-5">{open === current ? children : skeleton}</div>
    </>
  );
}
