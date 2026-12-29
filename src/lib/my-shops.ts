import { headers } from 'next/headers';
import { cache } from 'react';
import { ShopMemberRole, ShopStatus } from '@/constants/shop.constants';
import type { MyShop, MyShopDetails, MyShops } from '@/types/shop.types';
import { orNotFound } from './api/not-found';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export const loadMyShops = cache(async (): Promise<MyShops> => {
  await requireShopOwner();
  return shopsServerApi.list(await headers());
});

export const requireMyShop = cache(async (uuid: string): Promise<MyShopDetails> => {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.one(uuid, await headers()))).shop;
});

export const canFix = ({ status, memberRole }: MyShop) => status === ShopStatus.REJECTED && memberRole === ShopMemberRole.OWNER;
