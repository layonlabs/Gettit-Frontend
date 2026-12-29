import type { OtpLoginRole } from '@/types/auth.types';
import { UserRole } from './auth.constants';
import { AUTH_PATHS, CUSTOMER_PATHS, SHOP_PATHS } from './paths.constants';

export const ROLE_HOME: Record<OtpLoginRole, string> = {
  [UserRole.CUSTOMER]: CUSTOMER_PATHS.home,
  [UserRole.SHOP]: SHOP_PATHS.home,
};

export const ROLE_LOGIN: Record<OtpLoginRole, string> = {
  [UserRole.CUSTOMER]: AUTH_PATHS.login,
  [UserRole.SHOP]: AUTH_PATHS.shopLogin,
};

export const PRIVATE_AREAS: { path: string; role: OtpLoginRole }[] = [
  ...Object.values(CUSTOMER_PATHS).map((path) => ({ path, role: UserRole.CUSTOMER as const })),
  { path: SHOP_PATHS.home, role: UserRole.SHOP },
];
