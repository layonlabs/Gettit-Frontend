import type { PriceUnit } from '@/constants/product.constants';
import type { ProductName } from './product.types';

export interface ItemPrice {
  pricePaise: number | null;
  extraPricePaise: number | null;
  maxPages: number | null;
  isAvailable: boolean;
}

export interface ShopItem extends ItemPrice {
  uuid: string;
  options: Record<string, string>;
}

export interface ProductCard extends ProductName {
  imageUrl: string | null;
  priceUnit: PriceUnit;
  isAvailable: boolean;
  fromPaise: number | null;
  pricedCount: number;
  onCount: number;
}

export interface ProductCards {
  products: ProductCard[];
  hasMore: boolean;
}

export interface ShopProduct extends ProductName {
  imageUrl: string | null;
  priceUnit: PriceUnit;
  isAvailable: boolean;
  optionNames: string[];
  items: ShopItem[];
}

export type PriceChange = ItemPrice & { itemUuid: string };

export interface PriceFields {
  price: string;
  extra: string;
  maxPages: string;
  isAvailable: boolean;
}

export type PriceForm = Record<string, PriceFields>;

export type PriceField = 'price' | 'extra' | 'maxPages';

export type PriceErrors = Record<string, Partial<Record<PriceField, string>>>;

export interface PriceTable {
  columns: string[];
  rows: { title: string; items: (ShopItem | undefined)[] }[];
}
