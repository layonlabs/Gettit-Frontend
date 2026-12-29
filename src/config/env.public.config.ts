import type { PublicEnvConfig } from '../types/config.types';

const publicEnvConfig: PublicEnvConfig = {
  // Google Maps
  GOOGLE_MAPS_BROWSER_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY || '',
};

for (const [key, value] of Object.entries(publicEnvConfig)) {
  if (!value) throw new Error(`Missing environment variable: NEXT_PUBLIC_${key}`);
}

export { publicEnvConfig };
