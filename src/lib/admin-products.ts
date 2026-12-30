import { headers } from 'next/headers';
import { UserRole } from '@/constants/auth.constants';
import { adminServerApi } from './api/admin-server.api';
import { orNotFound } from './api/not-found';
import { requireRole } from './auth-guard';

export async function loadProductNames() {
  await requireRole(UserRole.ADMIN);
  return adminServerApi.productNames(await headers());
}

export async function loadProduct(uuid: string) {
  await requireRole(UserRole.ADMIN);
  return orNotFound(adminServerApi.product(uuid, await headers()));
}
