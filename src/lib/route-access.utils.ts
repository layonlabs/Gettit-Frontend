import { PRIVATE_AREAS, ROLE_HOME, ROLE_LOGIN } from '@/constants/access.constants';
import { UserRole } from '@/constants/auth.constants';
import { LANDING_PATHS } from '@/constants/paths.constants';
import type { LoggedInUser, OtpLoginRole } from '@/types/auth.types';

const LOGIN_ROLES: OtpLoginRole[] = [UserRole.CUSTOMER, UserRole.SHOP];

export function getLoginPageRole(pathname: string): OtpLoginRole | undefined {
  return LOGIN_ROLES.find((role) => ROLE_LOGIN[role] === pathname);
}

export function getRequiredRole(pathname: string): OtpLoginRole | undefined {
  if (getLoginPageRole(pathname)) return undefined;
  return PRIVATE_AREAS.find(({ path }) => pathname === path || pathname.startsWith(`${path}/`))?.role;
}

export function getHome(user: LoggedInUser | null): string {
  const role = LOGIN_ROLES.find((loginRole) => loginRole === user?.role);
  return role ? ROLE_HOME[role] : LANDING_PATHS.home;
}

export function hasOwnerDetails({ name, email }: LoggedInUser): boolean {
  return !!name && !!email;
}

export function getHomeLabel(user: LoggedInUser): string {
  return user.role === UserRole.SHOP ? 'Go to your shop' : 'Go to home';
}
