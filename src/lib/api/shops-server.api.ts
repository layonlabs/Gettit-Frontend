import type { ProductCard, ShopProduct } from '@/types/shop-product.types';
import type { MyShop, MyShops, ShopDetails, ShopDraft, ShopToFix } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  draft: (source: Headers) => serverApi.get<{ draft: ShopDraft | null }>('/shops/draft', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShop }>(`/shops/${encodeURIComponent(uuid)}`, source),
  details: (uuid: string, source: Headers) => serverApi.get<{ details: ShopDetails }>(`/shops/${encodeURIComponent(uuid)}/details`, source),
  toFix: (uuid: string, source: Headers) => serverApi.get<{ shop: ShopToFix }>(`/shops/${encodeURIComponent(uuid)}/registration`, source),
  products: (uuid: string, source: Headers) => serverApi.get<{ products: ProductCard[] }>(`/shops/${encodeURIComponent(uuid)}/products`, source),
  product: (uuid: string, product: string, source: Headers) => serverApi.get<ShopProduct>(`/shops/${encodeURIComponent(uuid)}/products/${encodeURIComponent(product)}`, source),
};
