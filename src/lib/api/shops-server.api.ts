import type { MyShop } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<{ shops: MyShop[] }>('/shops', source),
};
