import type { AddressParts } from '@/types/address.types';
import type { FoundPlace } from '@/types/maps.types';
import type { Coordinates } from '@/types/shop.types';
import { api } from './fetcher';

export const mapsApi = {
  search: (query: string, sessionToken: string) => api.post<{ places: FoundPlace[] }>('/maps/search', { query, sessionToken }),
  findPlace: (placeId: string, sessionToken: string) => api.post<Coordinates>('/maps/place', { placeId, sessionToken }),
  findAddress: (spot: Coordinates) => api.post<{ address: Partial<AddressParts> }>('/maps/address', spot),
};
