import { AppEnv } from '../constants/app.constants';
import type { EnvConfig } from '../types/config.types';

function originOf(value: string | undefined): string {
  return value && URL.canParse(value) ? new URL(value).origin : '';
}

function appEnvOf(value: string | undefined): AppEnv | '' {
  return Object.values(AppEnv).find((env) => env === value) ?? '';
}

const envConfig: EnvConfig = {
  // App
  APP_ENV: appEnvOf(process.env.APP_ENV),
  FRONTEND_URL: originOf(process.env.FRONTEND_URL),

  // Backend
  BACKEND_URL: originOf(process.env.BACKEND_URL),
};

for (const [key, value] of Object.entries(envConfig)) {
  if (value === '' || value === undefined) {
    throw new Error(`Missing or invalid environment variable: ${key}`);
  }
}

export { envConfig };
