import { UserRole } from './auth.constants';
import { ADMIN_PATHS, AUTH_PATHS, CUSTOMER_PATHS, SHOP_PATHS } from './paths.constants';

export const ROLE_HOME: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: CUSTOMER_PATHS.home,
  [UserRole.SHOP]: SHOP_PATHS.home,
  [UserRole.ADMIN]: ADMIN_PATHS.home,
};

export const ROLE_LOGIN: Record<UserRole, string> = {
  [UserRole.CUSTOMER]: AUTH_PATHS.login,
  [UserRole.SHOP]: AUTH_PATHS.shopLogin,
  [UserRole.ADMIN]: AUTH_PATHS.adminLogin,
};

export const PRIVATE_AREAS: { path: string; role: UserRole }[] = [
  ...Object.values(CUSTOMER_PATHS).map((path) => ({ path, role: UserRole.CUSTOMER })),
  { path: SHOP_PATHS.home, role: UserRole.SHOP },
  { path: ADMIN_PATHS.home, role: UserRole.ADMIN },
];
