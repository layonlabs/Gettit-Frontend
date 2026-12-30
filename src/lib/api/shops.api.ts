import type { ShopDraftStep } from '@/constants/shop.constants';
import type { ListPage } from '@/types/list.types';
import type { PriceChange, ProductCard, ProductCards, ShopProduct } from '@/types/shop-product.types';
import type { Coordinates, MyShopsPart, ShopDetailsBody, ShopHours, ShopLocationBody, ShopOpening, ShopRow, ShopTimes } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  list: async (after?: string): Promise<ListPage<ShopRow>> => {
    const { shops, hasMore } = await api.get<MyShopsPart>(`/shops${after ? `?${new URLSearchParams({ after })}` : ''}`);
    return { items: shops, hasMore };
  },
  start: (details: ShopDetailsBody) => api.post<{ shop: { uuid: string } }>('/shops', details),
  saveStep: (uuid: string, step: ShopDraftStep, body: ShopDetailsBody | ShopLocationBody | ShopHours) => api.patch<void>(`/shops/${uuid}/${step}`, body),
  switchOrders: (uuid: string, isAccepting: boolean) => api.patch<{ opening: ShopOpening }>(`/shops/${uuid}/orders`, { isAccepting }),
  saveSpecialHours: (uuid: string, date: string, times: ShopTimes | null) => api.patch<{ opening: ShopOpening }>(`/shops/${uuid}/special-hours`, { date, times }),
  removeSpecialHours: (uuid: string, date: string) => api.delete<{ opening: ShopOpening }>(`/shops/${uuid}/special-hours/${date}`),
  productsAfter: async (uuid: string, after: string): Promise<ListPage<ProductCard>> => {
    const { products, hasMore } = await api.get<ProductCards>(`/shops/${uuid}/products?${new URLSearchParams({ after })}`);
    return { items: products, hasMore };
  },
  switchProduct: (uuid: string, product: string, isAvailable: boolean) => api.patch<void>(`/shops/${uuid}/products/${product}`, { isAvailable }),
  savePrices: (uuid: string, product: string, prices: PriceChange[]) => api.patch<ShopProduct>(`/shops/${uuid}/products/${product}/prices`, { prices }),
  submit: (uuid: string) => api.post<void>(`/shops/${uuid}/submit`, { hasAgreed: true }),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
