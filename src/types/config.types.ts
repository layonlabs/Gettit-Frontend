import type { AppEnv } from '../constants/app.constants';

export interface EnvConfig {
  // App
  APP_ENV: AppEnv | '';
  FRONTEND_URL: string;

  // Backend
  BACKEND_URL: string;
}
