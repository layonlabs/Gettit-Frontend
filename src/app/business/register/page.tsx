import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { shopsServerApi } from '@/lib/api/shops-server.api';
import { requireShopOwner } from '@/lib/auth-guard';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { RegisterForm } from './_components/register-form';

export const metadata: Metadata = buildPrivateMetadata('Register your shop');

export default async function RegisterShopPage() {
  const owner = await requireShopOwner();
  const { shops, draft } = await shopsServerApi.list(await headers());

  return <RegisterForm owner={owner} draft={draft} hasOtherShops={shops.length > 0} />;
}
