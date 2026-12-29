import type { MetadataRoute } from 'next';
import { allowSearchEngineIndexing } from '@/config/env-mode';
import { envConfig } from '@/config/env.config';
import { API_PATH } from '@/constants/paths.constants';

export default function robots(): MetadataRoute.Robots {
  if (!allowSearchEngineIndexing()) return { rules: { userAgent: '*', allow: '/' } };

  return {
    rules: { userAgent: '*', allow: '/', disallow: API_PATH },
    sitemap: `${envConfig.FRONTEND_URL}/sitemap.xml`,
  };
}
