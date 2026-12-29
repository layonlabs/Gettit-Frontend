import { AppEnv } from '../constants/app.constants';
import { envConfig } from './env.config';

export function allowSearchEngineIndexing(): boolean {
  return envConfig.APP_ENV === AppEnv.PRODUCTION;
}
