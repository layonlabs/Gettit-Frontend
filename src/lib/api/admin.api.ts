import type { AdminShopFilters, AdminShopListPart, ShopDecision } from '@/types/admin-shop.types';
import type { AdminProduct, ChoiceSwitch, NewChoice } from '@/types/product.types';
import { api } from './fetcher';

export const adminApi = {
  shopsAfter: ({ status, search }: AdminShopFilters, after: string) => api.get<AdminShopListPart>(`/admin/shops?${new URLSearchParams({ status, search, after })}`),
  decideShop: (uuid: string, decision: ShopDecision) => api.post<void>(`/admin/shops/${uuid}/decision`, decision),
  shopsOffering: (uuid: string, { option, name }: NewChoice) => api.get<{ shopCount: number }>(`/admin/products/${uuid}/choices/shops?${new URLSearchParams({ option, name })}`),
  addChoice: (uuid: string, choice: NewChoice) => api.post<AdminProduct>(`/admin/products/${uuid}/choices`, choice),
  switchChoice: (uuid: string, choice: ChoiceSwitch) => api.patch<AdminProduct>(`/admin/products/${uuid}/choices`, choice),
};
