import { COUNTRY_CODE } from '@/constants/auth.constants';
import { REGISTER_ERRORS, ShopDraftStep } from '@/constants/shop.constants';
import { toMobileDigits } from '@/lib/phone.utils';
import { getUsualHours, listWeek, spreadHours, toWeek, USUAL_TIMES } from '@/lib/shop-hours.utils';
import type { SavedAddress, ShopDetailsBody, ShopDraft, ShopLocationBody, ShopRegistration, ShopRegistrationErrors, WeekBody } from '@/types/shop.types';
import { REGISTER_STEP_SCHEMAS } from '@/validators/shop.validators';

export const EMPTY_REGISTRATION: ShopRegistration = {
  shopName: '',
  phone: '',
  location: null,
  addressLine1: '',
  addressLine2: '',
  pincode: '',
  area: '',
  city: '',
  state: '',
  ...USUAL_TIMES,
  closedDays: [],
  hasAgreed: false,
};

export async function findErrors(step: number, form: ShopRegistration): Promise<ShopRegistrationErrors> {
  const result = await REGISTER_STEP_SCHEMAS[step].safeParseAsync(form);
  if (result.success) return {};
  const { issues } = result.error;
  if (issues.some(({ path }) => path[0] === 'location')) return { location: REGISTER_ERRORS.location };
  const wrongFields = Object.keys(form).filter((field) => issues.some(({ path }) => path[0] === field));
  return Object.fromEntries(wrongFields.map((field) => [field, issues.find(({ path }) => path[0] === field)!.message]));
}

export function countFinishedSteps(draft: ShopDraft | null): number {
  if (!draft) return 0;
  if (draft.latitude === null) return 1;
  return draft.week.length ? 3 : 2;
}

export function fromAddress(draft: SavedAddress) {
  const { latitude, longitude } = draft;
  return {
    location: latitude === null || longitude === null ? null : { latitude, longitude },
    addressLine1: draft.addressLine1 ?? '',
    addressLine2: draft.addressLine2 ?? '',
    pincode: draft.pincode ?? '',
    area: draft.area ?? '',
    city: draft.city ?? '',
    state: draft.state ?? '',
  };
}

export function fromDraft(draft: ShopDraft): Partial<ShopRegistration> {
  const { name, phone, week } = draft;
  return {
    shopName: name,
    phone: toMobileDigits(phone),
    ...fromAddress(draft),
    ...(week.length > 0 && getUsualHours(listWeek(week), USUAL_TIMES)),
  };
}

export function toDetails({ shopName, phone }: ShopRegistration): ShopDetailsBody {
  return { name: shopName.trim(), phone: COUNTRY_CODE + phone };
}

export function toLocation({ location, addressLine1, addressLine2, area, city, state, pincode }: ShopRegistration): ShopLocationBody {
  const { latitude, longitude } = location!;
  return { latitude, longitude, addressLine1, addressLine2: addressLine2.trim() || undefined, area, city, state, pincode };
}

export function toHours({ opensAt, closesAt, closedDays }: ShopRegistration): WeekBody {
  return { week: toWeek(spreadHours({ opensAt, closesAt, closedDays })) };
}

export const DRAFT_STEPS = [
  { step: ShopDraftStep.DETAILS, toBody: toDetails },
  { step: ShopDraftStep.LOCATION, toBody: toLocation },
  { step: ShopDraftStep.HOURS, toBody: toHours },
] as const;
