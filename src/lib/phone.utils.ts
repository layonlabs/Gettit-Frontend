import { COUNTRY_CODE } from '@/constants/auth.constants';
import { MOBILE_PATTERN, NON_DIGIT_PATTERN, PHONE_PREFIX_PATTERN } from '@/constants/patterns.constants';

export function toMobileDigits(value: string): string {
  return value.replace(NON_DIGIT_PATTERN, '').replace(PHONE_PREFIX_PATTERN, '').slice(0, 10);
}

export const loadPhoneRules = () => import('libphonenumber-js/mobile').catch(() => null);

export async function isIndianMobile(digits: string): Promise<boolean> {
  if (!MOBILE_PATTERN.test(digits)) return false;
  const rules = await loadPhoneRules();
  return !rules || !!rules.parsePhoneNumberFromString(COUNTRY_CODE + digits)?.isValid();
}

export function showMobile(phone: string): string {
  const digits = toMobileDigits(phone);
  return `${COUNTRY_CODE} ${digits.slice(0, 5)} ${digits.slice(5)}`;
}
