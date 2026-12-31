import type { NextConfig } from 'next';
import { appConfig } from './src/config/app.config';
import { allowSearchEngineIndexing } from './src/config/env-mode';
import { envConfig } from './src/config/env.config';
import './src/config/env.public.config';

const nextConfig: NextConfig = {
  output: process.env.BUILD_STANDALONE ? 'standalone' : undefined,
  experimental: { proxyClientMaxBodySize: `${appConfig.uploads.shopPhoto.maxMb + 1}mb` },
  async rewrites() {
    return [{ source: '/api/v1/:path*', destination: `${envConfig.BACKEND_URL}/api/v1/:path*` }];
  },
  async headers() {
    if (allowSearchEngineIndexing()) return [];
    return [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }] }];
  },
};

export default nextConfig;
