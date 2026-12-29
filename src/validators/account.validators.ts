import { z } from 'zod';
import { ACCOUNT_ERRORS } from '@/constants/account.constants';
import { EMAIL_PATTERN } from '@/constants/patterns.constants';

export const accountDetailsSchema = z.object({
  name: z.string().trim().min(1, ACCOUNT_ERRORS.name),
  email: z.string().trim().regex(EMAIL_PATTERN, ACCOUNT_ERRORS.email),
});
