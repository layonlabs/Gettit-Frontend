import type { MyShopDetails, MyShops, ShopDraft } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  draft: (source: Headers) => serverApi.get<{ draft: ShopDraft | null }>('/shops/draft', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShopDetails }>(`/shops/${encodeURIComponent(uuid)}`, source),
};
