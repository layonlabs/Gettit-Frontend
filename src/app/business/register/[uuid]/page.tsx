import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { canFix, requireMyShop } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { RegisterForm } from '../_components/register-form';

interface FixShopPageProps {
  params: Promise<{ uuid: string }>;
}

export async function generateMetadata({ params }: FixShopPageProps): Promise<Metadata> {
  const { name } = await requireMyShop((await params).uuid);
  return buildPrivateMetadata(`Fix ${name}`);
}

export default async function FixShopPage({ params }: FixShopPageProps) {
  const owner = await requireShopOwner();
  const shop = await requireMyShop((await params).uuid);
  if (!canFix(shop)) redirect(`${SHOP_PATHS.shops}/${shop.uuid}`);

  return <RegisterForm owner={owner} draft={shop} hasOtherShops fixReason={shop.rejectionReason} />;
}
