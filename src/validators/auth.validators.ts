import { z } from 'zod';
import { ADMIN_EMAIL_ERROR, ADMIN_PASSWORD_ERROR } from '@/constants/auth.constants';
import { EMAIL_PATTERN } from '@/constants/patterns.constants';

export const adminPasswordSchema = z.object({
  email: z.string().trim().regex(EMAIL_PATTERN, ADMIN_EMAIL_ERROR),
  password: z.string().min(1, ADMIN_PASSWORD_ERROR),
});
