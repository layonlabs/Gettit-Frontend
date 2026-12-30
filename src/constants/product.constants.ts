import { showNumber } from '@/lib/common.utils';

export enum PriceUnit {
  PAGE = 'page',
  BOOK = 'book',
  SHEET = 'sheet',
}

export const PRODUCT_LIMITS = {
  choiceNameLength: 24,
} as const;

export const PRICE_LIMITS = {
  maxRupees: 10_000,
  maxPages: 5000,
} as const;

export const CHOICE_NAME_ERROR = 'Please type a name.';

export const PRICE_WARNINGS = { [PriceUnit.PAGE]: 50, [PriceUnit.BOOK]: 1000, [PriceUnit.SHEET]: 200, extra: 200 };

export const PRICE_ERROR = 'Type a price, such as 2 or 1.50.';

export const EXTRA_PRICE_ERROR = 'Type 0 if there is no extra.';

export const MAX_PAGES_ERROR = `Type a number up to ${showNumber(PRICE_LIMITS.maxPages)}.`;

export const PRICE_TOO_HIGH_ERROR = `Prices can be up to ₹${showNumber(PRICE_LIMITS.maxRupees)}.`;
