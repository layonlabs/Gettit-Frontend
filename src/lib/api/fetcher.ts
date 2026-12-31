import type { AxiosRequestConfig } from 'axios';
import { axiosClient } from '@/config/axios.config';
import { ROLE_LOGIN } from '@/constants/access.constants';
import { MAINTENANCE_CODE, NO_CONNECTION_ERROR, NOT_LOGGED_IN_STATUS, REQUEST_FAILED_ERROR, UPLOAD_TIMEOUT_MS } from '@/constants/app.constants';
import { MAINTENANCE_PATH } from '@/constants/paths.constants';
import { getRequiredRole } from '@/lib/route-access.utils';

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
    const requiredRole = getRequiredRole(window.location.pathname);
    if (res.status === NOT_LOGGED_IN_STATUS && requiredRole) window.location.assign(ROLE_LOGIN[requiredRole]);
    throw new ApiClientError(res.data?.error || REQUEST_FAILED_ERROR, res.status, res.data?.code, res.data?.retryAfterSeconds);
  }

  return res.data;
}

export const api = {
  get: <T>(url: string) => fetcher<T>({ method: 'GET', url }),
  post: <T>(url: string, data?: unknown) => fetcher<T>({ method: 'POST', url, data }),
  patch: <T>(url: string, data: unknown) => fetcher<T>({ method: 'PATCH', url, data }),
  upload: <T>(method: 'POST' | 'PUT', url: string, image: File) => {
    const data = new FormData();
    data.append('image', image);
    return fetcher<T>({ method, url, data, timeout: UPLOAD_TIMEOUT_MS });
  },
  delete: <T>(url: string) => fetcher<T>({ method: 'DELETE', url }),
};
