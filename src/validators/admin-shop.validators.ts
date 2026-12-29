import { z } from 'zod';
import { WHITESPACE_PATTERN } from '@/constants/patterns.constants';
import { REASON_ERROR } from '@/constants/shop.constants';

export const reasonSchema = z
  .string()
  .transform((reason) => reason.replace(WHITESPACE_PATTERN, ' ').trim())
  .pipe(z.string().min(1, REASON_ERROR));
