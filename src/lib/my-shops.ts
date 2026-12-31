import { headers } from 'next/headers';
import { cache } from 'react';
import { ShopMemberRole, ShopStatus } from '@/constants/shop.constants';
import type { MyShop, MyShops, ShopChange, ShopDetails, ShopDraft, ShopPhoto, ShopToFix } from '@/types/shop.types';
import { orNotFound } from './api/not-found';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export async function loadMyShops(): Promise<MyShops & { draft: ShopDraft | null }> {
  await requireShopOwner();
  const source = await headers();
  const [list, { draft }] = await Promise.all([shopsServerApi.list(source), shopsServerApi.draft(source)]);
  return { ...list, draft };
}

export const requireMyShop = cache(async (uuid: string): Promise<MyShop> => {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.one(uuid, await headers()))).shop;
});

export async function loadShopDetails(uuid: string): Promise<ShopDetails> {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.details(uuid, await headers()))).details;
}

export async function loadShopChanges(uuid: string): Promise<ShopChange[]> {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.changes(uuid, await headers()))).changes;
}

export async function loadShopPhotos(uuid: string): Promise<ShopPhoto[]> {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.photos(uuid, await headers()))).photos;
}

export async function loadShopToFix(uuid: string): Promise<ShopToFix> {
  await requireShopOwner();
  return (await orNotFound(shopsServerApi.toFix(uuid, await headers()))).shop;
}

export const isOwner = ({ memberRole }: Pick<MyShop, 'memberRole'>) => memberRole === ShopMemberRole.OWNER;

export const canFix = (shop: MyShop) => shop.status === ShopStatus.REJECTED && isOwner(shop);
