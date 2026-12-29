'use client';

import { CircleUserRound, House, LogOut, Store, UserRound } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { UserRole } from '@/constants/auth.constants';
import { AUTH_PATHS, CUSTOMER_PATHS, LANDING_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { authApi } from '@/lib/api/auth.api';
import { showMobile } from '@/lib/phone.utils';
import type { LoggedInUser } from '@/types/auth.types';
import { ActionMenu } from './action-menu';

export function AccountMenu({ user }: { user: LoggedInUser }) {
  const router = useRouter();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const closeMenu = useCallback(() => setAnchor(null), []);
  const isShop = user.role === UserRole.SHOP;

  async function logOut() {
    setIsBusy(true);
    try {
      await authApi.logout();
      window.location.replace(isShop ? AUTH_PATHS.shopLogin : LANDING_PATHS.home);
    } catch (failure) {
      toast.error(failure instanceof Error ? failure.message : REQUEST_FAILED_ERROR);
      setIsBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={isBusy}
        aria-expanded={!!anchor}
        onClick={(event) => setAnchor(anchor ? null : event.currentTarget)}
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md px-2 font-medium tabular-nums hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60"
      >
        <CircleUserRound aria-hidden="true" className="size-6" />
        <span className="sr-only">Account menu, </span>
        <span className="max-sm:sr-only">{isBusy ? 'Logging out…' : user.name || showMobile(user.phone ?? '')}</span>
      </button>
      {anchor && (
        <ActionMenu
          anchor={anchor}
          label="Account menu"
          onClose={closeMenu}
          actions={[
            ...(isShop
              ? [{ label: 'Your shop', icon: Store, onSelect: () => router.push(SHOP_PATHS.home) }]
              : [
                  { label: 'Home', icon: House, onSelect: () => router.push(CUSTOMER_PATHS.home) },
                  { label: 'Your account', icon: UserRound, onSelect: () => router.push(CUSTOMER_PATHS.account) },
                ]),
            { label: 'Log out', icon: LogOut, onSelect: () => void logOut() },
          ]}
        />
      )}
    </>
  );
}
