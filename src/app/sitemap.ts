import type { MetadataRoute } from 'next';
import { allowSearchEngineIndexing } from '@/config/env-mode';
import { envConfig } from '@/config/env.config';
import { LANDING_PATHS } from '@/constants/paths.constants';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!allowSearchEngineIndexing()) return [];
  return Object.values(LANDING_PATHS).map((path) => ({ url: new URL(path, envConfig.FRONTEND_URL).href }));
}
