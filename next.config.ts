import type { NextConfig } from 'next';
import { allowSearchEngineIndexing } from './src/config/env-mode';
import { envConfig } from './src/config/env.config';

const nextConfig: NextConfig = {
  async rewrites() {
    return [{ source: '/api/v1/:path*', destination: `${envConfig.BACKEND_URL}/api/v1/:path*` }];
  },
  async headers() {
    if (allowSearchEngineIndexing()) return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
