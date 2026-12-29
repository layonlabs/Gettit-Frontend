import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireRole } from '@/lib/auth-guard';
import { hasOwnerDetails } from '@/lib/route-access.utils';
import { AboutYouForm } from './_components/about-you-form';

export const metadata: Metadata = {
  title: `About you | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function AboutYouPage() {
  const user = await requireRole(UserRole.SHOP);
  if (hasOwnerDetails(user)) redirect(SHOP_PATHS.home);

  return <AboutYouForm user={user} />;
}
