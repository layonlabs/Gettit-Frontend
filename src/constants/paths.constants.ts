export const LANDING_PATHS = {
  home: '/',
} as const;

export const AUTH_PATHS = {
  login: '/login',
  shopLogin: '/business/login',
  adminLogin: '/admin/login',
} as const;

export const CUSTOMER_PATHS = {
  home: '/home',
  account: '/account',
} as const;

export const SHOP_PATHS = {
  home: '/business',
  register: '/business/register',
  aboutYou: '/business/about-you',
  shops: '/business/shops',
  settings: '/business/settings',
} as const;

export const ADMIN_PATHS = {
  home: '/admin',
  shops: '/admin/shops',
  products: '/admin/products',
} as const;

export const LEGAL_PATHS = {
  terms: '/legal/terms',
  privacy: '/legal/privacy',
} as const;

export const MAINTENANCE_PATH = '/maintenance';

export const API_PATH = '/api/';
