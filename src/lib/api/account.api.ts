import type { AccountDetails } from '@/types/account.types';
import { api } from './fetcher';

export const accountApi = {
  saveDetails: (details: AccountDetails) => api.patch<void>('/account/details', details),
  savePhoto: (image: File) => api.upload<void>('PUT', '/account/photo', image),
  removePhoto: () => api.delete<void>('/account/photo'),
};
