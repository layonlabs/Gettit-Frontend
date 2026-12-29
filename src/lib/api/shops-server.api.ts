import type { MyShopDetails, MyShops } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShopDetails }>(`/shops/${encodeURIComponent(uuid)}`, source),
};
