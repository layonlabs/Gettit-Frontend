import type { Coordinates, NewShop } from '@/types/shop.types';
import { api } from './fetcher';

export const shopsApi = {
  register: (shop: NewShop) => api.post<{ shop: { uuid: string } }>('/shops', shop),
  findMapsLink: (mapsLink: string) => api.post<Coordinates>('/shops/maps-link', { mapsLink }),
};
