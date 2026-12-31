import type { ShopDraftStep } from '@/constants/shop.constants';
import type { OtpSent } from '@/types/auth.types';
import type { ListPage } from '@/types/list.types';
import type { PriceChange, ProductCard, ProductCards, ShopProduct } from '@/types/shop-product.types';
import type { Coordinates, MyShopsPart, ShopDetailsBody, ShopLocationBody, ShopOpening, ShopRow, ShopTimes, WeekBody } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  list: async (after?: string): Promise<ListPage<ShopRow>> => {
    const { shops, hasMore } = await api.get<MyShopsPart>(`/shops${after ? `?${new URLSearchParams({ after })}` : ''}`);
    return { items: shops, hasMore };
  },
  start: (details: ShopDetailsBody) => api.post<{ shop: { uuid: string } }>('/shops', details),
  saveStep: (uuid: string, step: ShopDraftStep, body: ShopDetailsBody | ShopLocationBody | WeekBody) => api.patch<void>(`/shops/${uuid}/${step}`, body),
  switchOrders: (uuid: string, isAccepting: boolean) => api.patch<{ opening: ShopOpening }>(`/shops/${uuid}/orders`, { isAccepting }),
  saveSpecialHours: (uuid: string, date: string, times: ShopTimes | null) => api.patch<{ opening: ShopOpening }>(`/shops/${uuid}/special-hours`, { date, times }),
  removeSpecialHours: (uuid: string, date: string) => api.delete<{ opening: ShopOpening }>(`/shops/${uuid}/special-hours/${date}`),
  askForName: (uuid: string, name: string) => api.post<void>(`/shops/${uuid}/changes/name`, { name }),
  askForAddress: (uuid: string, address: ShopLocationBody) => api.post<void>(`/shops/${uuid}/changes/address`, address),
  cancelChange: (uuid: string, change: string) => api.delete<void>(`/shops/${uuid}/changes/${change}`),
  sendPhoneOtp: (uuid: string, phone: string) => api.post<OtpSent>(`/shops/${uuid}/changes/phone/otp`, { phone }),
  changePhone: (uuid: string, phone: string, otp: string) => api.post<void>(`/shops/${uuid}/changes/phone`, { phone, otp }),
  addPhoto: (uuid: string, image: File) => api.upload<void>('POST', `/shops/${uuid}/photos`, image),
  changePhoto: (uuid: string, photo: string, image: File) => api.upload<void>('PUT', `/shops/${uuid}/photos/${photo}`, image),
  makeMainPhoto: (uuid: string, photo: string) => api.patch<void>(`/shops/${uuid}/photos/${photo}/main`, {}),
  removePhoto: (uuid: string, photo: string) => api.delete<void>(`/shops/${uuid}/photos/${photo}`),
  productsAfter: async (uuid: string, after: string): Promise<ListPage<ProductCard>> => {
    const { products, hasMore } = await api.get<ProductCards>(`/shops/${uuid}/products?${new URLSearchParams({ after })}`);
    return { items: products, hasMore };
  },
  switchProduct: (uuid: string, product: string, isAvailable: boolean) => api.patch<void>(`/shops/${uuid}/products/${product}`, { isAvailable }),
  savePrices: (uuid: string, product: string, prices: PriceChange[]) => api.patch<ShopProduct>(`/shops/${uuid}/products/${product}/prices`, { prices }),
  submit: (uuid: string) => api.post<void>(`/shops/${uuid}/submit`, { hasAgreed: true }),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
