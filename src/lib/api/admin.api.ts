import type { AdminChangeListPart, AdminShopFilters, AdminShopListPart, ShopChoice, ShopDecision } from '@/types/admin-shop.types';
import type { ListPage } from '@/types/list.types';
import type { AdminProduct, ChoiceSwitch, NewChoice, ProductName, ProductNames } from '@/types/product.types';
import { api } from './fetcher';

export const adminApi = {
  productsAfter: async (after: string): Promise<ListPage<ProductName>> => {
    const { products, hasMore } = await api.get<ProductNames>(`/admin/products?${new URLSearchParams({ after })}`);
    return { items: products, hasMore };
  },
  shopsAfter: ({ status, search }: AdminShopFilters, after: string) => api.get<AdminShopListPart>(`/admin/shops?${new URLSearchParams({ status, search, after })}`),
  changesAfter: (search: string, after: string) => api.get<AdminChangeListPart>(`/admin/shops/changes?${new URLSearchParams({ search, after })}`),
  decideChange: (uuid: string, change: string, choice: ShopChoice) => api.post<void>(`/admin/shops/${uuid}/changes/${change}/decision`, choice),
  decideShop: (uuid: string, decision: ShopDecision) => api.post<void>(`/admin/shops/${uuid}/decision`, decision),
  removeShopPhoto: (uuid: string, photo: string) => api.delete<void>(`/admin/shops/${uuid}/photos/${photo}`),
  saveProductImage: (uuid: string, image: File) => api.upload<Pick<AdminProduct, 'imageUrl'>>('PUT', `/admin/products/${uuid}/image`, image),
  removeProductImage: (uuid: string) => api.delete<Pick<AdminProduct, 'imageUrl'>>(`/admin/products/${uuid}/image`),
  shopsOffering: (uuid: string, { option, name }: NewChoice) => api.get<{ shopCount: number }>(`/admin/products/${uuid}/choices/shops?${new URLSearchParams({ option, name })}`),
  addChoice: (uuid: string, choice: NewChoice) => api.post<AdminProduct>(`/admin/products/${uuid}/choices`, choice),
  switchChoice: (uuid: string, choice: ChoiceSwitch) => api.patch<AdminProduct>(`/admin/products/${uuid}/choices`, choice),
};
