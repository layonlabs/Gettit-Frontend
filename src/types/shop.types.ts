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

export interface ShopDraft {
  uuid: string;
  name: string;
  phone: string;
  opensAt: string | null;
  closesAt: string | null;
  closedDays: number[];
  addressLine1: string | null;
  addressLine2: string | null;
  area: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  latitude: number | null;
  longitude: number | null;
}

export interface RegisteredShop extends ShopHours {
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

export interface MyShop extends RegisteredShop {
  rejectionReason: string | null;
  memberRole: ShopMemberRole;
}

export interface ShopPlace extends Coordinates {
  state: string;
}

export interface MyShopDetails extends MyShop, ShopPlace {
  hasPrices: boolean;
}

export type ShopCardDetails = Omit<MyShop, 'uuid' | 'phone' | 'status' | 'rejectionReason' | 'memberRole'>;

export type ShopRegistrationErrors = Partial<Record<keyof ShopRegistration, string>>;

export interface ShopPhoto {
  id: string;
  file: File;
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

export interface IndiaTime {
  day: number;
  minutes: number;
}
