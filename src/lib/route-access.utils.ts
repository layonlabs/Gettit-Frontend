import { PRIVATE_AREAS, ROLE_HOME, ROLE_LOGIN } from '@/constants/access.constants';
import { UserRole } from '@/constants/auth.constants';
import { LANDING_PATHS } from '@/constants/paths.constants';
import type { LoggedInUser } from '@/types/auth.types';

const HOME_LABELS: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: 'Go to home',
  [UserRole.SHOP]: 'Go to your shop',
  [UserRole.ADMIN]: 'Go to admin',
};

export function getLoginPageRole(pathname: string): UserRole | undefined {
  return Object.values(UserRole).find((role) => ROLE_LOGIN[role] === pathname);
}

export function getRequiredRole(pathname: string): UserRole | undefined {
  if (getLoginPageRole(pathname)) return undefined;
  return PRIVATE_AREAS.find(({ path }) => pathname === path || pathname.startsWith(`${path}/`))?.role;
}

export function getHome(user: LoggedInUser | null): string {
  return user ? ROLE_HOME[user.role] : LANDING_PATHS.home;
}

export function hasOwnerDetails({ name, email }: LoggedInUser): boolean {
  return !!name && !!email;
}

export function getHomeLabel(user: LoggedInUser): string {
  return HOME_LABELS[user.role];
}
