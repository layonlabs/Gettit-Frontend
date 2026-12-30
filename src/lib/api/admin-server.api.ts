import type { AdminShopFilters, AdminShopList, AdminShopReview } from '@/types/admin-shop.types';
import type { AdminProduct, ProductName } from '@/types/product.types';
import { serverApi } from './server-fetcher';

export const adminServerApi = {
  shops: ({ status, search }: AdminShopFilters, source: Headers) => serverApi.get<AdminShopList>(`/admin/shops?${new URLSearchParams({ status, search })}`, source),
  shop: (uuid: string, source: Headers) => serverApi.get<AdminShopReview>(`/admin/shops/${encodeURIComponent(uuid)}`, source),
  productNames: (source: Headers) => serverApi.get<{ products: ProductName[] }>('/admin/products', source),
  product: (uuid: string, source: Headers) => serverApi.get<AdminProduct>(`/admin/products/${encodeURIComponent(uuid)}`, source),
};
