import { headers } from 'next/headers';
import { cache } from 'react';
import { UserRole } from '@/constants/auth.constants';
import type { AdminShopFilters } from '@/types/admin-shop.types';
import { adminServerApi } from './api/admin-server.api';
import { orNotFound } from './api/not-found';
import { requireRole } from './auth-guard';

export async function loadShops(filters: AdminShopFilters) {
  await requireRole(UserRole.ADMIN);
  return adminServerApi.shops(filters, await headers());
}

export async function loadShopChanges(search: string) {
  await requireRole(UserRole.ADMIN);
  return adminServerApi.shopChanges(search, await headers());
}

export const loadShopReview = cache(async (uuid: string) => {
  await requireRole(UserRole.ADMIN);
  return orNotFound(adminServerApi.shop(uuid, await headers()));
});
