import type { Coordinates, ShopDetailsBody, ShopDraftStep, ShopHoursBody, ShopLocationBody } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  start: (details: ShopDetailsBody) => api.post<{ shop: { uuid: string } }>('/shops', details),
  saveStep: (uuid: string, step: ShopDraftStep, body: ShopDetailsBody | ShopLocationBody | ShopHoursBody) => api.patch<void>(`/shops/${uuid}/${step}`, body),
  submit: (uuid: string) => api.post<void>(`/shops/${uuid}/submit`, { hasAgreed: true }),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
