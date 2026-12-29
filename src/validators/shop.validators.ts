import { z } from 'zod';
import { PHONE_ERROR } from '@/constants/auth.constants';
import { EMAIL_PATTERN, PINCODE_PATTERN } from '@/constants/patterns.constants';
import { REGISTER_ERRORS, WEEKDAYS } from '@/constants/shop.constants';
import { isIndianMobile } from '@/lib/phone.utils';

const filled = (message: string) => z.string().trim().min(1, message);

const shopStep = z
  .object({
    shopName: filled(REGISTER_ERRORS.shopName),
    hasOtherLegalName: z.boolean(),
    legalName: z.string().trim(),
    phone: z.string().refine(isIndianMobile, PHONE_ERROR),
  })
  .refine(({ hasOtherLegalName, legalName }) => !hasOtherLegalName || legalName !== '', { path: ['legalName'], error: REGISTER_ERRORS.legalName });

const locationStep = z.object({
  location: z.object({ latitude: z.number(), longitude: z.number() }, { error: REGISTER_ERRORS.location }),
  addressLine1: filled(REGISTER_ERRORS.addressLine1),
  pincode: z.string().regex(PINCODE_PATTERN, REGISTER_ERRORS.pincode),
  area: filled(REGISTER_ERRORS.area),
  city: filled(REGISTER_ERRORS.city),
  state: filled(REGISTER_ERRORS.state),
});

const hoursStep = z
  .object({
    opensAt: z.string(),
    closesAt: z.string(),
    closedDays: z.array(z.number()).max(WEEKDAYS.length - 1, REGISTER_ERRORS.closedDays),
  })
  .refine(({ opensAt, closesAt }) => opensAt !== closesAt, { path: ['closesAt'], error: REGISTER_ERRORS.closesAt });

const ownerStep = z.object({
  ownerName: filled(REGISTER_ERRORS.ownerName),
  email: z.string().trim().regex(EMAIL_PATTERN, REGISTER_ERRORS.email),
  hasAgreed: z.literal(true, REGISTER_ERRORS.hasAgreed),
});

export const REGISTER_STEP_SCHEMAS = [shopStep, locationStep, hoursStep, ownerStep];
