import { ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import { requireShopOwner } from '@/lib/auth-guard';
import { isOwner, loadShopDetails, requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { showDays, showTimes } from '@/lib/shop-hours.utils';
import { NextStepBox } from '../../_components/next-step-box';
import { OpeningBox } from '../../_components/opening-box';
import { SetupList } from '../../_components/setup-list';

interface ShopPageProps {
  params: Promise<{ uuid: string }>;
}

export async function generateMetadata({ params }: ShopPageProps): Promise<Metadata> {
  const { name } = await requireMyShop((await params).uuid);
  return buildPrivateMetadata(name);
}

export default async function ShopPage({ params }: ShopPageProps) {
  await requireShopOwner();
  const { uuid } = await params;
  const [shop, details] = await Promise.all([requireMyShop(uuid), loadShopDetails(uuid)]);
  const { opening, hasPrices, closedDays } = shop;
  const facts = [
    { label: 'Timing', text: showTimes(shop) },
    closedDays.length ? { label: 'Closed on', text: showDays(closedDays) } : { label: 'Open on', text: 'Every day' },
    { label: 'Phone', text: showMobile(details.phone) },
    { label: 'Address', text: `${details.addressLine1}, ${details.area}` },
  ];

  return (
    <div className="grid gap-7 lg:gap-8">
      <h1 className="text-2xl font-semibold tracking-tight lg:text-[32px] lg:leading-tight">{SHOP_STATUS_TEXT[shop.status].title}</h1>
      {opening && hasPrices ? <OpeningBox shop={shop} opening={opening} canEdit={isOwner(shop)} /> : <NextStepBox shop={shop} details={details} />}
      <SetupList shop={shop} />
      <section className="border-t pt-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Your shop</h2>
          <Link href={`${SHOP_PATHS.shops}/${uuid}/details`} className="flex min-h-11 items-center gap-1.5 rounded-md font-semibold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            See details
            <ChevronRight aria-hidden="true" className="size-4.5" />
          </Link>
        </div>
        <dl className="mt-3 grid grid-cols-2 gap-5 xl:grid-cols-4">
          {facts.map(({ label, text }) => (
            <div key={label} className="min-w-0">
              <dt className="text-[15px] text-muted-foreground">{label}</dt>
              <dd className="font-semibold wrap-anywhere tabular-nums">{text}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
