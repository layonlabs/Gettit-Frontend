import type { ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import type { RegisteredShop, ShopPhoto, ShopPlace, ShopRow } from './shop.types';

export interface AdminShopRow extends ShopRow {
  ownerName: string;
  since: string;
}

export interface AdminShopFilters {
  status: ShopStatus;
  search: string;
}

export interface AdminShopListPart {
  shops: AdminShopRow[];
  hasMore: boolean;
}

export interface AdminShopList extends AdminShopListPart {
  counts: Record<ShopStatus, number>;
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
  time?: string;
  by?: string;
  reason?: string | null;
}

export interface AdminShopReview {
  shop: AdminShop;
  similarShops: ShopRow[];
  decisions: PastDecision[];
  photos: ShopPhoto[];
}

export type ShopChoice = { decision: ShopStatus.APPROVED } | { decision: ShopStatus.REJECTED; reason: string };

export type ShopDecision = ShopChoice & Pick<AdminShop, 'submittedAt'>;
