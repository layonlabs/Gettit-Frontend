'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/shared/button';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { UserRole } from '@/constants/auth.constants';
import { AUTH_PATHS } from '@/constants/paths.constants';
import { authApi } from '@/lib/api/auth.api';
import { showMobile } from '@/lib/phone.utils';
import type { LoggedInUser } from '@/types/auth.types';

export function LoginStatus() {
  const router = useRouter();
  const [user, setUser] = useState<LoggedInUser | null>(null);
  const [isBusy, setIsBusy] = useState(false);

  useEffect(() => {
    authApi
      .me()
      .then((login) => setUser(login.user))
      .catch(() => undefined);
  }, []);

  if (!user) return null;
  const isShop = user.role === UserRole.SHOP;

  async function logOut() {
    setIsBusy(true);
    try {
      await authApi.logout();
      router.replace(isShop ? AUTH_PATHS.shopLogin : AUTH_PATHS.login);
    } catch (failure) {
      toast.error(failure instanceof Error ? failure.message : REQUEST_FAILED_ERROR);
      setIsBusy(false);
    }
  }

  return (
    <div className="mt-4 flex flex-col items-center gap-4">
      <p role="status" className="tabular-nums">
        Logged in as a {isShop ? 'shop' : 'customer'}, {showMobile(user.phone ?? '')}
      </p>
      <Button variant="outline" onClick={logOut} isBusy={isBusy} busyText="Logging out…">
        Log out
      </Button>
    </div>
  );
}
