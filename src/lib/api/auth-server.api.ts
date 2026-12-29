import type { LoggedInUser } from '@/types/auth.types';
import { serverApi } from './server-fetcher';

export const authServerApi = {
  me: (source: Headers) => serverApi.get<{ user: LoggedInUser }>('/auth/me', source),
};
