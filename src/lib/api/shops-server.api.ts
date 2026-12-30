import type { ProductName } from '@/types/product.types';
import type { ShopProduct } from '@/types/shop-product.types';
import type { MyShopDetails, MyShops, ShopDraft } from '@/types/shop.types';
import { serverApi } from './server-fetcher';

export const shopsServerApi = {
  list: (source: Headers) => serverApi.get<MyShops>('/shops', source),
  draft: (source: Headers) => serverApi.get<{ draft: ShopDraft | null }>('/shops/draft', source),
  one: (uuid: string, source: Headers) => serverApi.get<{ shop: MyShopDetails }>(`/shops/${encodeURIComponent(uuid)}`, source),
  productNames: (uuid: string, source: Headers) => serverApi.get<{ products: ProductName[] }>(`/shops/${encodeURIComponent(uuid)}/products`, source),
  product: (uuid: string, product: string, source: Headers) => serverApi.get<ShopProduct>(`/shops/${encodeURIComponent(uuid)}/products/${encodeURIComponent(product)}`, source),
};
