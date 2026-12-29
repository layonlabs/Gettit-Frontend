import type { HealthReport } from '@/types/health.types';
import { api } from './fetcher';

export function getHealth() {
  return api.get<HealthReport>('/health');
}
