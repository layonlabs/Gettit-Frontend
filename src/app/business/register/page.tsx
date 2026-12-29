import type { Metadata } from 'next';
import { requireShopOwner } from '@/lib/auth-guard';
import { loadMyShops } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { RegisterForm } from './_components/register-form';

export const metadata: Metadata = buildPrivateMetadata('Register your shop');

export default async function RegisterShopPage() {
  const owner = await requireShopOwner();
  const { shops, draft } = await loadMyShops();

  return <RegisterForm owner={owner} draft={draft} hasOtherShops={shops.length > 0} />;
}
