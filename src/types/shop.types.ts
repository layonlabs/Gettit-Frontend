import type { ShopMemberRole, ShopStatus } from '@/constants/shop.constants';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ShopRegistration {
  shopName: string;
  phone: string;
  location: Coordinates | null;
  addressLine1: string;
  addressLine2: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  opensAt: string;
  closesAt: string;
  closedDays: number[];
  hasAgreed: boolean;
}

export interface ShopDetailsBody {
  name: string;
  phone: string;
}

export interface ShopLocationBody extends Coordinates {
  addressLine1: string;
  addressLine2?: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
}

export interface ShopHours {
  opensAt: string;
  closesAt: string;
  closedDays: number[];
}

export interface WeekDay {
  weekday: number;
  opensAt: string | null;
  closesAt: string | null;
}

export interface WeekBody {
  week: WeekDay[];
}

export interface DayTimes {
  isClosed: boolean;
  times: ShopTimes;
}

export interface WeekDayTimes extends DayTimes {
  weekday: number;
}

export interface SavedAddress {
  addressLine1: string | null;
  addressLine2: string | null;
  area: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface ShopDraft extends SavedAddress, WeekBody {
  uuid: string;
  name: string;
  phone: string;
}

export interface RegisteredShop extends WeekBody {
  uuid: string;
  name: string;
  phone: string;
  status: ShopStatus;
  addressLine1: string;
  addressLine2: string | null;
  area: string;
  city: string;
  pincode: string;
}

export type AddressWords = Pick<RegisteredShop, 'addressLine1' | 'addressLine2' | 'area' | 'city' | 'pincode'>;

export interface ShopAddress extends AddressWords, ShopPlace {}

export interface ShopDetails extends ShopAddress {
  phone: string;
  rejectionReason: string | null;
}

export interface ShopChange {
  uuid: string;
  status: ShopStatus.PENDING | ShopStatus.REJECTED;
  rejectionReason: string | null;
  newName: string | null;
  newAddress: ShopAddress | null;
  createdAt: string;
}

export interface ChangeSide {
  value: string;
  spot?: Coordinates;
}

export interface ShopToFix extends ShopDraft {
  rejectionReason: string | null;
}

export interface ShopPlace extends Coordinates {
  state: string;
}

export type ShopTimes = Pick<ShopHours, 'opensAt' | 'closesAt'>;

export interface SpecialDay {
  date: string;
  opensAt: string | null;
  closesAt: string | null;
}

export interface ShopOpening {
  isAccepting: boolean;
  isOpen: boolean;
  opensAt: string | null;
  closesAt: string | null;
  isSpecial: boolean;
  today: string;
  workingDay: string;
  specialDays: SpecialDay[];
}

export interface MyShop extends WeekBody {
  uuid: string;
  name: string;
  status: ShopStatus;
  memberRole: ShopMemberRole;
  hasPrices: boolean;
  opening: ShopOpening | null;
}

export type ShopInMenu = Pick<MyShop, 'uuid'> & Partial<Pick<MyShop, 'name' | 'status' | 'hasPrices' | 'opening'>>;

export type ShopCardDetails = Omit<RegisteredShop, 'uuid' | 'phone' | 'status' | 'week'> & ShopHours;

export type ShopRegistrationErrors = Partial<Record<keyof ShopRegistration, string>>;

export interface ShopPhoto {
  uuid: string;
  url: string;
}

export interface RegisterStepProps {
  form: ShopRegistration;
  errors: ShopRegistrationErrors;
  onChange: (changes: Partial<ShopRegistration>) => void;
}

export type ShopRow = Pick<RegisteredShop, 'uuid' | 'name' | 'status' | 'area' | 'city'>;

export interface MyShopsPart {
  shops: ShopRow[];
  hasMore: boolean;
}

export interface MyShops extends MyShopsPart {
  toFix: number;
}
