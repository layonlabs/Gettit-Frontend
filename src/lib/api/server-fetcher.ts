import { axiosClient } from '@/config/axios.config';
import { envConfig } from '@/config/env.config';
import { REQUEST_FAILED_ERROR, SERVER_REQUEST_TIMEOUT_MS } from '@/constants/app.constants';
import { ApiClientError } from './fetcher';

const FORWARDED_HEADERS = ['cookie', 'x-forwarded-for'];

async function get<T>(path: string, source: Headers): Promise<T> {
  const headers = Object.fromEntries(FORWARDED_HEADERS.flatMap((name) => (source.has(name) ? [[name, source.get(name)!]] : [])));
  const res = await axiosClient.get(path, { baseURL: `${envConfig.BACKEND_URL}/api/v1`, headers, timeout: SERVER_REQUEST_TIMEOUT_MS });
  if (res.status < 200 || res.status >= 300) throw new ApiClientError(res.data?.error || REQUEST_FAILED_ERROR, res.status, res.data?.code);
  return res.data;
}

export const serverApi = { get };
