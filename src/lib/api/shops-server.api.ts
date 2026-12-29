import type { MyShop, MyShops } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShop }>(`/shops/${encodeURIComponent(uuid)}`, source),
};
