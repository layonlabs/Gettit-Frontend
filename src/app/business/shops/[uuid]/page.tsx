import type { Metadata } from 'next';
import Link from 'next/link';
import { ShopFront } from '@/components/shared/shop-front';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import { requireShopOwner } from '@/lib/auth-guard';
import { canFix, requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { FixNote } from '../../_components/fix-note';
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
  const shop = await requireMyShop((await params).uuid);
  const { status, rejectionReason } = shop;

  return (
    <div className="grid gap-6 lg:gap-8">
      <section className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm lg:flex">
        <ShopFront name={shop.name} status={status} className="h-36 w-full sm:h-52 lg:order-last lg:h-auto lg:min-h-48 lg:w-80 lg:shrink-0 xl:w-96" />
        <div className="min-w-0 flex-1 self-center p-5 lg:p-8">
          <h1 className="text-xl font-semibold tracking-tight lg:text-3xl">{SHOP_STATUS_TEXT[status].title}</h1>
          {status === ShopStatus.PENDING && (
            <p className="mt-1 text-muted-foreground">
              We&apos;ll call you on <span className="whitespace-nowrap">{showMobile(shop.phone)}</span>.
            </p>
          )}
          {status === ShopStatus.APPROVED && <p className="mt-1 text-muted-foreground">{shop.hasPrices ? 'Nothing to do now. Payments open here next.' : 'Add your prices next.'}</p>}
          {status === ShopStatus.REJECTED && rejectionReason && <FixNote reason={rejectionReason} className="mt-3" />}
          {canFix(shop) && (
            <Link href={`${SHOP_PATHS.register}/${shop.uuid}`} className={buttonStyle('primary', 'mt-4 w-full sm:w-auto')}>
              Fix and send again
            </Link>
          )}
        </div>
      </section>

      <SetupList shop={shop} />
    </div>
  );
}
