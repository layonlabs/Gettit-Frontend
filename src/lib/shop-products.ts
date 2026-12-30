import { headers } from 'next/headers';
import { cache } from 'react';
import { orNotFound } from './api/not-found';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export async function loadShopProducts(shopUuid: string) {
  await requireShopOwner();
  return orNotFound(shopsServerApi.products(shopUuid, await headers()));
}

export const loadShopProduct = cache(async (shopUuid: string, uuid: string) => {
  await requireShopOwner();
  return orNotFound(shopsServerApi.product(shopUuid, uuid, await headers()));
});
