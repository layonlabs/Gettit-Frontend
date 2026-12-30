import { z } from 'zod';
import { WHITESPACE_PATTERN } from '@/constants/patterns.constants';

export const cleanText = (message: string) =>
  z
    .string()
    .transform((text) => text.replace(WHITESPACE_PATTERN, ' ').trim())
    .pipe(z.string().min(1, message));
