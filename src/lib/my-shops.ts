import { headers } from 'next/headers';
import { cache } from 'react';
import type { MyShop, MyShops } from '@/types/shop.types';
import { orNotFound } from './api/not-found';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export const loadMyShops = cache(async (): Promise<MyShops> => {
  await requireShopOwner();
  return shopsServerApi.list(await headers());
});

export const requireMyShop = cache(async (uuid: string): Promise<MyShop> => {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.one(uuid, await headers()))).shop;
});
