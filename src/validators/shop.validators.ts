import { z } from 'zod';
import { PHONE_ERROR } from '@/constants/auth.constants';
import { PINCODE_PATTERN } from '@/constants/patterns.constants';
import { REGISTER_ERRORS, WEEKDAYS } from '@/constants/shop.constants';
import { isIndianMobile } from '@/lib/phone.utils';
import type { ShopTimes } from '@/types/shop.types';

const filled = (message: string) => z.string().trim().min(1, message);

const shopStep = z.object({
  shopName: filled(REGISTER_ERRORS.shopName),
  phone: z.string().refine(isIndianMobile, PHONE_ERROR),
});

const locationStep = z.object({
  location: z.object({ latitude: z.number(), longitude: z.number() }, { error: REGISTER_ERRORS.location }),
  addressLine1: filled(REGISTER_ERRORS.addressLine1),
  pincode: z.string().regex(PINCODE_PATTERN, REGISTER_ERRORS.pincode),
  area: filled(REGISTER_ERRORS.area),
  city: filled(REGISTER_ERRORS.city),
  state: filled(REGISTER_ERRORS.state),
});

const hasTwoTimes = ({ opensAt, closesAt }: ShopTimes) => opensAt !== closesAt;

export const hoursSchema = z
  .object({
    opensAt: z.string(),
    closesAt: z.string(),
    closedDays: z.array(z.number()).max(WEEKDAYS.length - 1, REGISTER_ERRORS.closedDays),
  })
  .refine(hasTwoTimes, { path: ['closesAt'], error: REGISTER_ERRORS.closesAt });

export const weekSchema = z.array(z.object({ isClosed: z.boolean(), times: z.object({ opensAt: z.string(), closesAt: z.string() }) }).refine(({ isClosed, times }) => isClosed || hasTwoTimes(times))).refine((days) => days.some(({ isClosed }) => !isClosed));

const confirmStep = z.object({ hasAgreed: z.literal(true, REGISTER_ERRORS.hasAgreed) });

export const REGISTER_STEP_SCHEMAS = [shopStep, locationStep, hoursSchema, confirmStep];
