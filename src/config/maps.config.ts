import { DEFAULT_COUNTRY } from '@/constants/app.constants';
import { publicEnvConfig } from './env.public.config';

export const mapsConfig = {
  browserKey: publicEnvConfig.GOOGLE_MAPS_BROWSER_KEY,
  language: 'en',
  region: DEFAULT_COUNTRY,
  zoom: 18,
  search: { minLetters: 3, maxLetters: 100, waitMs: 300 },
  myLocation: { timeoutMs: 15_000, maxAccuracyMeters: 500 },
};
