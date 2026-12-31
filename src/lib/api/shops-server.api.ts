import type { ProductCards, ShopProduct } from '@/types/shop-product.types';
import type { MyShop, MyShops, ShopChange, ShopDetails, ShopDraft, ShopPhoto, ShopToFix } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  draft: (source: Headers) => serverApi.get<{ draft: ShopDraft | null }>('/shops/draft', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShop }>(`/shops/${encodeURIComponent(uuid)}`, source),
  details: (uuid: string, source: Headers) => serverApi.get<{ details: ShopDetails }>(`/shops/${encodeURIComponent(uuid)}/details`, source),
  changes: (uuid: string, source: Headers) => serverApi.get<{ changes: ShopChange[] }>(`/shops/${encodeURIComponent(uuid)}/changes`, source),
  photos: (uuid: string, source: Headers) => serverApi.get<{ photos: ShopPhoto[] }>(`/shops/${encodeURIComponent(uuid)}/photos`, source),
  toFix: (uuid: string, source: Headers) => serverApi.get<{ shop: ShopToFix }>(`/shops/${encodeURIComponent(uuid)}/registration`, source),
  products: (uuid: string, source: Headers) => serverApi.get<ProductCards>(`/shops/${encodeURIComponent(uuid)}/products`, source),
  product: (uuid: string, product: string, source: Headers) => serverApi.get<ShopProduct>(`/shops/${encodeURIComponent(uuid)}/products/${encodeURIComponent(product)}`, source),
};
