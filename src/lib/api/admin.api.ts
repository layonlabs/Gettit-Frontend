import type { AdminShopFilters, AdminShopListPart, ShopDecision } from '@/types/admin-shop.types';
import { api } from './fetcher';

export const adminApi = {
  shopsAfter: ({ status, search }: AdminShopFilters, after: string) => api.get<AdminShopListPart>(`/admin/shops?${new URLSearchParams({ status, search, after })}`),
  decideShop: (uuid: string, decision: ShopDecision) => api.post<void>(`/admin/shops/${uuid}/decision`, decision),
};
