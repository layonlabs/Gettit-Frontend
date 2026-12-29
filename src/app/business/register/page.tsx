import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { shopsServerApi } from '@/lib/api/shops-server.api';
import { requireRole } from '@/lib/auth-guard';
import { RegisterForm } from './_components/register-form';

export const metadata: Metadata = {
  title: `Register your shop | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function RegisterShopPage() {
  const owner = await requireRole(UserRole.SHOP);
  const { shops, draft } = await shopsServerApi.list(await headers());

  return <RegisterForm owner={owner} draft={draft} hasOtherShops={shops.length > 0} />;
}
