import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';
import { ROLE_LOGIN } from '@/constants/access.constants';
import { MAINTENANCE_CODE, NOT_LOGGED_IN_STATUS } from '@/constants/app.constants';
import { SESSION_COOKIE, UserRole } from '@/constants/auth.constants';
import { MAINTENANCE_PATH, SHOP_PATHS } from '@/constants/paths.constants';
import type { LoggedInUser, OtpLoginRole } from '@/types/auth.types';
import { authServerApi } from './api/auth-server.api';
import { ApiClientError } from './api/fetcher';
import { hasOwnerDetails } from './route-access.utils';

const loadUser = cache(async (): Promise<LoggedInUser | null> => {
  if (!(await cookies()).has(SESSION_COOKIE)) return null;
  const source = await headers();
  try {
    return (await authServerApi.me(source)).user;
  } catch (failure) {
    if (failure instanceof ApiClientError && failure.status === NOT_LOGGED_IN_STATUS) return null;
    throw failure;
  }
});

export async function getVisitor(): Promise<LoggedInUser | null> {
  await cookies();
  return loadUser().catch(() => null);
}

export async function requireRole(role: OtpLoginRole): Promise<LoggedInUser> {
  const user = await loadUser().catch((failure) => {
    if (failure instanceof ApiClientError && failure.code === MAINTENANCE_CODE) redirect(MAINTENANCE_PATH);
    throw failure;
  });
  if (user?.role !== role) redirect(ROLE_LOGIN[role]);
  return user;
}

export async function requireShopOwner(): Promise<LoggedInUser> {
  const user = await requireRole(UserRole.SHOP);
  if (!hasOwnerDetails(user)) redirect(SHOP_PATHS.aboutYou);
  return user;
}
