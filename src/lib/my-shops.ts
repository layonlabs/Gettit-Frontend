import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import type { MyShop, MyShops } from '@/types/shop.types';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export const loadMyShops = cache(async (): Promise<MyShops> => {
  await requireShopOwner();
  return shopsServerApi.list(await headers());
});

export async function requireMyShop(uuid: string): Promise<MyShop> {
  const { shops } = await loadMyShops();
  const shop = shops.find((mine) => mine.uuid === uuid);
  if (!shop) notFound();
  return shop;
}
