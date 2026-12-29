import type { ShopEventKind, ShopStatus } from '@/constants/shop.constants';
import type { RegisteredShop, ShopPlace } from './shop.types';

export interface AdminShopRow {
  uuid: string;
  name: string;
  status: ShopStatus;
  area: string;
  city: string;
  ownerName: string;
  since: string;
}

export interface AdminShopFilters {
  status: ShopStatus;
  search: string;
}

export interface AdminShopList {
  shops: AdminShopRow[];
  hasMore: boolean;
  counts: Record<ShopStatus, number>;
}

export interface AdminShop extends RegisteredShop, ShopPlace {
  createdAt: string;
  submittedAt: string;
  owner: { name: string; phone: string | null; email: string };
}

export type SimilarShop = Pick<AdminShopRow, 'uuid' | 'name' | 'status' | 'area' | 'city'>;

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
  similarShops: SimilarShop[];
  decisions: PastDecision[];
}

export type ShopChoice = { decision: ShopStatus.APPROVED } | { decision: ShopStatus.REJECTED; reason: string };

export type ShopDecision = ShopChoice & Pick<AdminShop, 'submittedAt'>;
