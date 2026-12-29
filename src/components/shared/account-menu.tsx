'use client';

import { CircleUserRound, House, LogOut, Store, UserRound } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { UserRole } from '@/constants/auth.constants';
import { AUTH_PATHS, CUSTOMER_PATHS, LANDING_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { authApi } from '@/lib/api/auth.api';
import { showMobile } from '@/lib/phone.utils';
import type { LoggedInUser } from '@/types/auth.types';
import { ActionMenu, type MenuAction } from './action-menu';

interface AccountMenuProps {
  user: LoggedInUser;
  hasShop?: boolean;
  align?: 'left' | 'right';
}

export function AccountMenu({ user, hasShop = true, align = 'right' }: AccountMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const closeMenu = useCallback(() => setAnchor(null), []);
  const isShop = user.role === UserRole.SHOP;

  const mobile = showMobile(user.phone ?? '');
  const shopPages = hasShop ? [{ label: 'Your shops', icon: Store, path: SHOP_PATHS.shops }] : [];
  const customerPages = [
    { label: 'Home', icon: House, path: CUSTOMER_PATHS.home },
    { label: 'Your account', icon: UserRound, path: CUSTOMER_PATHS.account },
  ];
  const actions: MenuAction[] = [
    ...(isShop ? shopPages : customerPages)
      .filter(({ path }) => path !== pathname)
      .map(({ label, icon, path }) => ({ label, icon, onSelect: () => router.push(path) })),
    { label: 'Log out', icon: LogOut, onSelect: () => void logOut() },
  ];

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
        aria-label={isBusy ? 'Logging out…' : 'Account menu'}
        className="grid size-11 cursor-pointer place-items-center rounded-full hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring aria-expanded:bg-muted disabled:opacity-60"
      >
        <CircleUserRound aria-hidden="true" className="size-6.5" />
      </button>
      {anchor && (
        <ActionMenu
          anchor={anchor}
          label="Account menu"
          onClose={closeMenu}
          align={align}
          header={
            <>
              <p className="font-semibold wrap-anywhere tabular-nums">{user.name || mobile}</p>
              {user.name && <p className="text-[15px] text-muted-foreground tabular-nums">{mobile}</p>}
            </>
          }
          actions={actions}
        />
      )}
    </>
  );
}
