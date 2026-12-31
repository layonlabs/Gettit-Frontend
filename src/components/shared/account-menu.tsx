'use client';

import { ChevronsUpDown, CircleUserRound, House, LogOut, Settings, Store, UserRound } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import { UserRole } from '@/constants/auth.constants';
import { ROLE_LOGIN } from '@/constants/access.constants';
import { CUSTOMER_PATHS, LANDING_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { authApi } from '@/lib/api/auth.api';
import { failureMessage } from '@/lib/common.utils';
import { showMobile } from '@/lib/phone.utils';
import type { LoggedInUser } from '@/types/auth.types';
import type { MenuAction } from '@/types/ui.types';
import { ActionMenu } from './action-menu';
import { Avatar } from './avatar';
import { Skeleton } from './skeleton';

interface AccountMenuProps {
  user: LoggedInUser;
  hasShop?: boolean;
  isWide?: boolean;
}

export function AccountMenu({ user, ...props }: Omit<AccountMenuProps, 'user'> & Partial<Pick<AccountMenuProps, 'user'>>) {
  return user ? <UserMenu user={user} {...props} /> : <Skeleton className={props.isWide ? 'h-12' : 'm-2 size-7 rounded-full!'} />;
}

function UserMenu({ user, hasShop = true, isWide = false }: AccountMenuProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [isBusy, setIsBusy] = useState(false);
  const closeMenu = useCallback(() => setAnchor(null), []);

  const contact = user.phone ? showMobile(user.phone) : user.email;
  const pages = {
    [UserRole.CUSTOMER]: [
      { label: 'Home', icon: House, path: CUSTOMER_PATHS.home },
      { label: 'Your account', icon: UserRound, path: CUSTOMER_PATHS.account },
    ],
    [UserRole.SHOP]: hasShop
      ? [
          { label: 'Your shops', icon: Store, path: SHOP_PATHS.shops },
          { label: 'Settings', icon: Settings, path: SHOP_PATHS.settings },
        ]
      : [],
    [UserRole.ADMIN]: [],
  }[user.role];
  const actions: MenuAction[] = [
    ...pages
      .filter(({ path }) => path !== pathname)
      .map(({ label, icon, path }) => ({ label, icon, onSelect: () => router.push(path) })),
    { label: 'Log out', icon: LogOut, onSelect: () => void logOut() },
  ];

  async function logOut() {
    setIsBusy(true);
    try {
      await authApi.logout();
      window.location.replace(user.role === UserRole.CUSTOMER ? LANDING_PATHS.home : ROLE_LOGIN[user.role]);
    } catch (failure) {
      toast.error(failureMessage(failure));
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
        className={`cursor-pointer focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60 ${isWide ? 'flex min-h-12 w-full items-center gap-2.5 rounded-md px-2.5 text-left hover:bg-card aria-expanded:bg-card' : 'grid size-11 place-items-center rounded-full hover:bg-muted aria-expanded:bg-muted'}`}
      >
        {user.name ? <Avatar name={user.name} photoUrl={user.photoUrl} /> : <CircleUserRound aria-hidden="true" className="size-6.5 shrink-0" />}
        {isWide && (
          <>
            <span className="min-w-0 flex-1 truncate text-[15px] font-semibold">{user.name || contact}</span>
            <ChevronsUpDown aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
          </>
        )}
      </button>
      {anchor && (
        <ActionMenu
          anchor={anchor}
          label="Account menu"
          onClose={closeMenu}
          align={isWide ? 'beside' : 'right'}
          header={
            <>
              <p className="font-semibold wrap-anywhere tabular-nums">{user.name || contact}</p>
              {user.name && <p className="text-[15px] wrap-anywhere text-muted-foreground tabular-nums">{contact}</p>}
            </>
          }
          actions={actions}
        />
      )}
    </>
  );
}
