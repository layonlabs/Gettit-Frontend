'use client';

import { AccountMenu } from '@/components/shared/account-menu';
import { Logo } from '@/components/shared/logo';
import { useFieldLift } from '@/hooks/use-field-lift';
import type { LoggedInUser } from '@/types/auth.types';

interface ShopFormLayoutProps {
  user?: LoggedInUser;
  hasShop: boolean;
  aside: React.ReactNode;
  children: React.ReactNode;
}

export function ShopFormLayout({ user, hasShop, aside, children }: ShopFormLayoutProps) {
  const page = useFieldLift<HTMLElement>();

  return (
    <main ref={page} className="min-h-dvh lg:grid lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col px-5 lg:px-10">
        <div className="flex items-center gap-2 py-4 lg:py-6">
          <Logo />
          <span className="text-muted-foreground">for shops</span>
          <div className="ml-auto">
            <AccountMenu user={user} hasShop={hasShop} />
          </div>
        </div>
        {children}
      </div>

      <aside className="sticky top-0 hidden h-dvh flex-col items-center justify-center overflow-hidden bg-scene-sky px-8 lg:flex">{aside}</aside>
    </main>
  );
}
