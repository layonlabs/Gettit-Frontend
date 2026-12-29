import type { ShopStatus } from '@/constants/shop.constants';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ShopLocation extends Coordinates {
  source: 'map' | 'device' | 'link' | 'saved';
}

export interface ShopRegistration {
  shopName: string;
  hasOtherLegalName: boolean;
  legalName: string;
  phone: string;
  location: ShopLocation | null;
  addressLine1: string;
  addressLine2: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  opensAt: string;
  closesAt: string;
  closedDays: number[];
  ownerName: string;
  email: string;
  hasAgreed: boolean;
}

export interface ShopDetailsBody {
  name: string;
  legalName?: string;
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

export interface ShopHoursBody {
  opensAt: string;
  closesAt: string;
  closedDays: number[];
}

export interface ShopOwnerBody {
  ownerName: string;
  email: string;
  hasAgreed: boolean;
}

export type ShopDraftStep = 'details' | 'location' | 'hours';

export interface ShopDraft {
  uuid: string;
  name: string;
  legalName: string | null;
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

export interface MyShop {
  uuid: string;
  name: string;
  phone: string;
  status: ShopStatus;
  rejectionReason: string | null;
  memberRole: 'owner' | 'staff';
  opensAt: string;
  closesAt: string;
  closedDays: number[];
  addressLine1: string;
  addressLine2: string | null;
  area: string;
  city: string;
  pincode: string;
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

export interface MyShops {
  shops: MyShop[];
  draft: ShopDraft | null;
}
