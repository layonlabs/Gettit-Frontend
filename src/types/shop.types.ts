import type { ShopStatus } from '@/constants/shop.constants';

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ShopLocation extends Coordinates {
  source: 'map' | 'device' | 'link';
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

export interface NewShop extends Coordinates {
  name: string;
  legalName?: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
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
