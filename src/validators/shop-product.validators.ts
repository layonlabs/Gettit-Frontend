import { z } from 'zod';
import { PRICE_PATTERN, WHOLE_NUMBER_PATTERN } from '@/constants/patterns.constants';
import { EXTRA_PRICE_ERROR, MAX_PAGES_ERROR, PRICE_ERROR, PRICE_LIMITS, PRICE_TOO_HIGH_ERROR } from '@/constants/product.constants';

const rupees = (min: number, message: string) =>
  z.string().trim().regex(PRICE_PATTERN, message).transform(Number).pipe(z.number().min(min, message).max(PRICE_LIMITS.maxRupees, PRICE_TOO_HIGH_ERROR));

export const PRICE_SCHEMAS = {
  price: rupees(0.01, PRICE_ERROR),
  extra: rupees(0, EXTRA_PRICE_ERROR),
  maxPages: z.string().trim().regex(WHOLE_NUMBER_PATTERN, MAX_PAGES_ERROR).transform(Number).pipe(z.number().min(1, MAX_PAGES_ERROR).max(PRICE_LIMITS.maxPages, MAX_PAGES_ERROR)),
};
