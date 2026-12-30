import { headers } from 'next/headers';
import { orNotFound } from './api/not-found';
import { shopsServerApi } from './api/shops-server.api';
import { requireShopOwner } from './auth-guard';

export async function loadShopProductNames(shopUuid: string) {
  await requireShopOwner();
  return shopsServerApi.productNames(shopUuid, await headers());
}

export async function loadShopProduct(shopUuid: string, uuid: string) {
  await requireShopOwner();
  return orNotFound(shopsServerApi.product(shopUuid, uuid, await headers()));
}
