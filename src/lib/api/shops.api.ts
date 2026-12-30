import type { ShopDraftStep } from '@/constants/shop.constants';
import type { PriceChange, ShopProduct } from '@/types/shop-product.types';
import type { Coordinates, MyShopsPart, ShopDetailsBody, ShopHours, ShopLocationBody } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  listAfter: (after: string) => api.get<MyShopsPart>(`/shops?${new URLSearchParams({ after })}`),
  start: (details: ShopDetailsBody) => api.post<{ shop: { uuid: string } }>('/shops', details),
  saveStep: (uuid: string, step: ShopDraftStep, body: ShopDetailsBody | ShopLocationBody | ShopHours) => api.patch<void>(`/shops/${uuid}/${step}`, body),
  savePrices: (uuid: string, product: string, prices: PriceChange[]) => api.patch<ShopProduct>(`/shops/${uuid}/products/${product}/prices`, { prices }),
  submit: (uuid: string) => api.post<void>(`/shops/${uuid}/submit`, { hasAgreed: true }),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
