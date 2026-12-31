import type { Metadata } from 'next';
import { requireShopOwner } from '@/lib/auth-guard';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { ShopShell } from '../_components/shop-shell';
import { PersonalDetails } from './_components/personal-details';

export const metadata: Metadata = buildPrivateMetadata('Settings');

export default async function SettingsPage() {
  const user = await requireShopOwner();

  return (
    <ShopShell user={user}>
      <h1 className="mb-5 text-2xl font-semibold tracking-tight">Personal details</h1>
      <PersonalDetails key={`${user.name} ${user.email}`} user={user} />
    </ShopShell>
  );
}
