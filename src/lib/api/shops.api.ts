import type { Coordinates, ShopDetailsBody, ShopDraftStep, ShopHoursBody, ShopLocationBody, ShopOwnerBody } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  start: (details: ShopDetailsBody) => api.post<{ shop: { uuid: string } }>('/shops', details),
  saveStep: (uuid: string, step: ShopDraftStep, body: ShopDetailsBody | ShopLocationBody | ShopHoursBody) => api.patch<void>(`/shops/${uuid}/${step}`, body),
  submit: (uuid: string, owner: ShopOwnerBody) => api.post<void>(`/shops/${uuid}/submit`, owner),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
