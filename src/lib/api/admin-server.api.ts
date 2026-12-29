import type { AdminShopFilters, AdminShopList, AdminShopReview } from '@/types/admin-shop.types';
import { serverApi } from './server-fetcher';

export const adminServerApi = {
  shops: ({ status, search }: AdminShopFilters, source: Headers) => serverApi.get<AdminShopList>(`/admin/shops?${new URLSearchParams({ status, search })}`, source),
  shop: (uuid: string, source: Headers) => serverApi.get<AdminShopReview>(`/admin/shops/${encodeURIComponent(uuid)}`, source),
};
