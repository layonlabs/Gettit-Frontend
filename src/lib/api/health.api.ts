import type { HealthReport } from '@/types/health.types';
import { api } from './fetcher';

export const healthApi = {
  get: () => api.get<HealthReport>('/health'),
};
