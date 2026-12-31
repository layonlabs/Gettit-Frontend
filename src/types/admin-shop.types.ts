import type { CHANGES_TAB, ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import type { AddressWords, RegisteredShop, ShopAddress, ShopPhoto, ShopPlace, ShopRow } from './shop.types';

export interface AdminShopRow extends ShopRow {
  ownerName: string;
  since: string;
}

export interface AdminShopFilters {
  status: ShopStatus;
  search: string;
}

export type AdminShopTab = ShopStatus | typeof CHANGES_TAB;

export interface AdminShopCounts {
  counts: Record<AdminShopTab, number>;
}

export interface AdminShopListPart {
  shops: AdminShopRow[];
  hasMore: boolean;
}

export type AdminShopList = AdminShopListPart & AdminShopCounts;

export interface AdminChangeRow {
  uuid: string;
  since: string;
  shop: Pick<ShopRow, 'uuid' | 'name' | 'area' | 'city'>;
  newName: string | null;
  newAddress: AddressWords | null;
  hasSameWords: boolean;
}

export interface AdminChangeListPart {
  changes: AdminChangeRow[];
  hasMore: boolean;
}

export type AdminChangeList = AdminChangeListPart & AdminShopCounts;

export interface AdminShopChange {
  uuid: string;
  status: ShopStatus;
  oldName: string | null;
  newName: string | null;
  oldAddress: ShopAddress | null;
  newAddress: ShopAddress | null;
  rejectionReason: string | null;
  adminName: string | null;
  createdAt: string;
  decidedAt: string | null;
}

export interface AdminShop extends RegisteredShop, ShopPlace {
  createdAt: string;
  submittedAt: string;
  owner: { name: string; phone: string | null; email: string };
}

export interface PastDecision {
  decision: ShopStatus.APPROVED | ShopStatus.REJECTED;
  reason: string | null;
  submittedAt: string | null;
  createdAt: string;
  adminName: string;
}

export interface ShopEvent {
  kind: ShopEventKind;
  title?: string;
  detail?: string;
  time?: string;
  by?: string;
  reason?: string | null;
}

export interface AdminShopReview {
  shop: AdminShop;
  similarShops: ShopRow[];
  decisions: PastDecision[];
  photos: ShopPhoto[];
  changes: AdminShopChange[];
  sameNameShops: ShopRow[];
}

export interface QuickReason {
  label: string;
  reason: string;
}

export type ShopChoice = { decision: ShopStatus.APPROVED } | { decision: ShopStatus.REJECTED; reason: string };

export type ShopDecision = ShopChoice & Pick<AdminShop, 'submittedAt'>;
