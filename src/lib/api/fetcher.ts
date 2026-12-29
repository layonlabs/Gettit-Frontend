import type { AxiosRequestConfig } from 'axios';
import { axiosClient } from '@/config/axios.config';
import { MAINTENANCE_CODE, NO_CONNECTION_ERROR, REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { MAINTENANCE_PATH } from '@/constants/paths.constants';

export class ApiClientError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = 'ApiClientError';
  }
}

async function fetcher<T>(config: AxiosRequestConfig): Promise<T> {
  const res = await axiosClient.request(config).catch(() => {
    throw new ApiClientError(NO_CONNECTION_ERROR, 0);
  });

  if (res.status < 200 || res.status >= 300) {
    if (res.data?.code === MAINTENANCE_CODE) window.location.assign(MAINTENANCE_PATH);
    throw new ApiClientError(res.data?.error || REQUEST_FAILED_ERROR, res.status, res.data?.code, res.data?.retryAfterSeconds);
  }

  return res.data;
}

export const api = {
  get: <T>(url: string) => fetcher<T>({ method: 'GET', url }),
  post: <T>(url: string, data?: unknown) => fetcher<T>({ method: 'POST', url, data }),
  patch: <T>(url: string, data: unknown) => fetcher<T>({ method: 'PATCH', url, data }),
  delete: <T>(url: string) => fetcher<T>({ method: 'DELETE', url }),
};
