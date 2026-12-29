import type { AppEnv } from '../constants/app.constants';

export interface EnvConfig {
  // App
  APP_ENV: AppEnv | '';

  // Frontend
  FRONTEND_URL: string;

  // Backend
  BACKEND_URL: string;
}

export interface PublicEnvConfig {
  // Google map
  GOOGLE_MAPS_BROWSER_KEY: string;
}
