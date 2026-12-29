import type { PincodeDetails } from '@/types/address.types';
import { api } from './fetcher';

export const pincodesApi = {
  find: (pincode: string) => api.get<PincodeDetails>(`/pincodes/${pincode}`),
};
