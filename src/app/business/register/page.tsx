import type { Metadata } from 'next';
import { AccountMenu } from '@/components/shared/account-menu';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { requireRole } from '@/lib/auth-guard';
import { toMobileDigits } from '@/lib/phone.utils';
import { RegisterForm } from './_components/register-form';

export const metadata: Metadata = {
  title: `Register your shop | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function RegisterShopPage() {
  const owner = await requireRole(UserRole.SHOP);

  return (
    <RegisterForm
      phone={toMobileDigits(owner.phone ?? '')}
      ownerName={owner.name ?? ''}
      email={owner.email ?? ''}
      accountMenu={<AccountMenu user={owner} />}
    />
  );
}
