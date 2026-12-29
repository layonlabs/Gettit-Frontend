import type { Metadata } from 'next';
import { appConfig } from '@/config/app.config';
import { ShopStatus } from '@/constants/shop.constants';
import { SHOP_GET_READY, SHOP_NEXT_STEPS, SHOP_STATUS_TEXT } from '@/data/shops.data';
import { requireShopOwner } from '@/lib/auth-guard';
import { requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { ProgressSteps } from '../../_components/progress-steps';
import { ShopFront } from '../../_components/shop-front';

interface ShopPageProps {
  params: Promise<{ uuid: string }>;
}

export async function generateMetadata({ params }: ShopPageProps): Promise<Metadata> {
  const { name } = await requireMyShop((await params).uuid);
  return { title: `${name} | ${appConfig.name}`, robots: { index: false, follow: false } };
}

export default async function ShopPage({ params }: ShopPageProps) {
  await requireShopOwner();
  const shop = await requireMyShop((await params).uuid);
  const { status, rejectionReason } = shop;

  const current = status === ShopStatus.APPROVED ? 2 : 1;

  return (
    <div className="grid gap-4 lg:gap-6">
      <section className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm lg:flex">
        <ShopFront name={shop.name} status={status} className="h-36 w-full sm:h-52 lg:order-last lg:h-auto lg:w-80 lg:shrink-0 xl:w-96" />
        <div className="min-w-0 flex-1 p-5 lg:p-8">
          <h1 className="text-xl font-semibold tracking-tight lg:text-2xl">{SHOP_STATUS_TEXT[status].title}</h1>
          {status === ShopStatus.PENDING && (
            <p className="mt-1 text-muted-foreground">
              We&apos;ll call you on <span className="whitespace-nowrap">{showMobile(shop.phone)}</span>.
            </p>
          )}
          {status === ShopStatus.REJECTED && rejectionReason && <p className="mt-1 wrap-anywhere text-muted-foreground">{rejectionReason}</p>}
          <div className="mt-6 lg:mt-8">
            <ProgressSteps steps={SHOP_NEXT_STEPS.map(({ title }) => ({ title }))} current={current} isAcross />
          </div>
        </div>
      </section>

      <section className="rounded-md bg-card p-5 text-card-foreground shadow-sm lg:p-8">
        <h2 className="text-lg font-semibold">Keep these ready</h2>
        <p className="text-muted-foreground">We&apos;ll ask for them once your shop is approved.</p>
        <ul className="mt-5 grid gap-4 sm:grid-cols-3">
          {SHOP_GET_READY.map(({ title, icon: Icon }) => (
            <li key={title} className="flex items-center gap-3 font-medium">
              <span className="grid size-10 shrink-0 place-items-center rounded-md bg-secondary text-secondary-foreground">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              {title}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
