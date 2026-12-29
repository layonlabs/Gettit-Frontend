import { COUNTRY_CODE } from '@/constants/auth.constants';
import { toMobileDigits } from '@/lib/phone.utils';
import type { ShopDetailsBody, ShopDraft, ShopHoursBody, ShopLocationBody, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
import { REGISTER_STEP_SCHEMAS } from '@/validators/shop.validators';

export const EMPTY_REGISTRATION: ShopRegistration = {
  shopName: '',
  hasOtherLegalName: false,
  legalName: '',
  phone: '',
  location: null,
  addressLine1: '',
  addressLine2: '',
  pincode: '',
  area: '',
  city: '',
  state: '',
  opensAt: '09:00',
  closesAt: '21:00',
  closedDays: [],
  ownerName: '',
  email: '',
  hasAgreed: false,
};

export async function findErrors(step: number, form: ShopRegistration): Promise<ShopRegistrationErrors> {
  const result = await REGISTER_STEP_SCHEMAS[step].safeParseAsync(form);
  if (result.success) return {};
  const { issues } = result.error;
  const wrongFields = Object.keys(form).filter((field) => issues.some(({ path }) => path[0] === field));
  return Object.fromEntries(wrongFields.map((field) => [field, issues.find(({ path }) => path[0] === field)!.message]));
}

export function countFinishedSteps(draft: ShopDraft | null): number {
  if (!draft) return 0;
  if (draft.latitude === null) return 1;
  return draft.opensAt === null ? 2 : 3;
}

export function fromDraft(draft: ShopDraft): Partial<ShopRegistration> {
  const { name, legalName, phone, latitude, longitude, opensAt, closesAt, closedDays } = draft;
  return {
    shopName: name,
    hasOtherLegalName: !!legalName,
    legalName: legalName ?? '',
    phone: toMobileDigits(phone),
    location: latitude === null || longitude === null ? null : { latitude, longitude, source: 'saved' },
    addressLine1: draft.addressLine1 ?? '',
    addressLine2: draft.addressLine2 ?? '',
    pincode: draft.pincode ?? '',
    area: draft.area ?? '',
    city: draft.city ?? '',
    state: draft.state ?? '',
    ...(opensAt && closesAt && { opensAt, closesAt, closedDays }),
  };
}

export function toDetails({ shopName, legalName, phone }: ShopRegistration): ShopDetailsBody {
  return { name: shopName.trim(), legalName: legalName.trim() || undefined, phone: COUNTRY_CODE + phone };
}

export function toLocation({ location, addressLine1, addressLine2, area, city, state, pincode }: ShopRegistration): ShopLocationBody {
  const { latitude, longitude } = location!;
  return { latitude, longitude, addressLine1, addressLine2: addressLine2.trim() || undefined, area, city, state, pincode };
}

export function toHours({ opensAt, closesAt, closedDays }: ShopRegistration): ShopHoursBody {
  return { opensAt, closesAt, closedDays };
}

export const DRAFT_STEPS = [
  { step: 'details', toBody: toDetails },
  { step: 'location', toBody: toLocation },
  { step: 'hours', toBody: toHours },
] as const;
