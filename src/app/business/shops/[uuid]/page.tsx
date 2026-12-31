import { ChevronRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import { requireShopOwner } from '@/lib/auth-guard';
import { isOwner, loadShopDetails, loadShopPhotos, requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { showClosedDays, showWeekTimes } from '@/lib/shop-hours.utils';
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
  const [shop, details, photos] = await Promise.all([requireMyShop(uuid), loadShopDetails(uuid), loadShopPhotos(uuid)]);
  const { opening, hasPrices, week } = shop;
  const closedDays = showClosedDays(week);
  const facts = [
    { label: 'Timing', text: showWeekTimes(week) },
    closedDays ? { label: 'Closed on', text: closedDays } : { label: 'Open on', text: 'Every day' },
    { label: 'Phone', text: showMobile(details.phone) },
    { label: 'Address', text: `${details.addressLine1}, ${details.area}` },
  ];

  return (
    <div className="grid gap-7 lg:gap-8">
      <h1 className="text-2xl font-semibold tracking-tight lg:text-[32px] lg:leading-tight">{SHOP_STATUS_TEXT[shop.status].title}</h1>
      {opening && hasPrices ? <OpeningBox shop={shop} opening={opening} canEdit={isOwner(shop)} /> : <NextStepBox shop={shop} details={details} />}
      <SetupList shop={shop} />
      {photos.length === 0 && isOwner(shop) && (
        <section aria-label="Shop photos" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-md border bg-card px-5 py-4 text-card-foreground">
          <div className="min-w-0 flex-[1_1_14rem]">
            <h2 className="font-semibold">Add photos of your shop</h2>
            <p className="text-[15px] text-muted-foreground">Customers trust a shop more when they can see it.</p>
          </div>
          <Link href={`${SHOP_PATHS.shops}/${uuid}/details#photos`} className={buttonStyle('outline', 'h-11! max-sm:w-full')}>
            Add photos
          </Link>
        </section>
      )}
      <section className="border-t pt-7">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold tracking-tight">Your shop</h2>
          <Link href={`${SHOP_PATHS.shops}/${uuid}/details`} className="flex min-h-11 items-center gap-1.5 rounded-md font-semibold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
            Open My shop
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
