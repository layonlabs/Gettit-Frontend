import { COUNTRY_CODE } from '@/constants/auth.constants';
import type { Coordinates, NewShop, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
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

export function toNewShop(form: ShopRegistration, { latitude, longitude }: Coordinates): NewShop {
  const { shopName, legalName, phone, addressLine1, addressLine2, area, city, state, pincode, opensAt, closesAt, closedDays, ownerName, email, hasAgreed } = form;
  return {
    name: shopName,
    legalName: legalName.trim() || undefined,
    phone: COUNTRY_CODE + phone,
    latitude,
    longitude,
    addressLine1,
    addressLine2: addressLine2.trim() || undefined,
    area,
    city,
    state,
    pincode,
    opensAt,
    closesAt,
    closedDays,
    ownerName,
    email,
    hasAgreed,
  };
}
