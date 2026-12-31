import type { AdminChangeList, AdminShopFilters, AdminShopList, AdminShopReview } from '@/types/admin-shop.types';
import type { AdminProduct, ProductNames } from '@/types/product.types';
import { serverApi } from './server-fetcher';

export const adminServerApi = {
  shops: ({ status, search }: AdminShopFilters, source: Headers) => serverApi.get<AdminShopList>(`/admin/shops?${new URLSearchParams({ status, search })}`, source),
  shopChanges: (search: string, source: Headers) => serverApi.get<AdminChangeList>(`/admin/shops/changes?${new URLSearchParams({ search })}`, source),
  shop: (uuid: string, source: Headers) => serverApi.get<AdminShopReview>(`/admin/shops/${encodeURIComponent(uuid)}`, source),
  productNames: (source: Headers) => serverApi.get<ProductNames>('/admin/products', source),
  product: (uuid: string, source: Headers) => serverApi.get<AdminProduct>(`/admin/products/${encodeURIComponent(uuid)}`, source),
};
