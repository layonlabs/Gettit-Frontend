export enum AppEnv {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production',
}

export const MAINTENANCE_CODE = 'MAINTENANCE';

export const NO_CONNECTION_ERROR = "We couldn't connect. Please check your internet and try again.";

export const REQUEST_FAILED_ERROR = 'Something went wrong. Please try again.';

export const BAD_REQUEST_STATUS = 400;

export const NOT_LOGGED_IN_STATUS = 401;

export const NOT_FOUND_STATUS = 404;

export const CONFLICT_STATUS = 409;

export const FIELD_ERROR_STATUSES: readonly number[] = [BAD_REQUEST_STATUS, CONFLICT_STATUS];

export const SERVER_REQUEST_TIMEOUT_MS = 3000;

export const DEFAULT_COUNTRY = 'IN';

export enum FloatingCorner {
  TOP_LEFT = 'top-left',
  TOP_RIGHT = 'top-right',
  BOTTOM_LEFT = 'bottom-left',
  BOTTOM_RIGHT = 'bottom-right',
}

export const PAISE_PER_RUPEE = 100;

export enum ToastId {
  ABOUT_YOU = 'about-you',
  DECISION = 'decision',
  LOGIN = 'login',
  OPENING = 'opening',
  PHOTOS = 'photos',
  PRICES = 'prices',
  PRODUCT = 'product',
  REGISTER = 'register-shop',
  SETTINGS = 'settings',
  SHOP_DETAILS = 'shop-details',
}

export const UPLOAD_TIMEOUT_MS = 60_000;
