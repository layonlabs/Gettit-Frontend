import { Lock } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonStyle } from '@/components/ui/button';
import { StatusDot } from '@/components/ui/status-dot';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { joinFilled } from '@/lib/common.utils';
import { canFix, isOwner, loadShopChanges, loadShopDetails, loadShopPhotos, requireMyShop } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { getShopLabel } from '@/lib/shop-opening.utils';
import { FindUs } from './_components/find-us';
import { OpenHours } from './_components/open-hours';
import { ShopName } from './_components/shop-name';
import { ShopPhotos } from './_components/shop-photos';

export const metadata: Metadata = buildPrivateMetadata('My shop');

export default async function MyShopPage({ params }: { params: Promise<{ uuid: string }> }) {
  await requireShopOwner();
  const { uuid } = await params;
  const [shop, details, photos, changes] = await Promise.all([requireMyShop(uuid), loadShopDetails(uuid), loadShopPhotos(uuid), loadShopChanges(uuid)]);
  const { label, dot } = getShopLabel(shop);
  const canEdit = shop.status === ShopStatus.APPROVED && isOwner(shop);

  return (
    <div>
      <ShopPhotos shop={shop} photos={photos} canEdit={isOwner(shop)} />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:mt-6">
        <ShopName shop={shop} change={changes.find(({ newName }) => newName)} canEdit={canEdit}>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted-foreground">
            {joinFilled([details.area, details.city])}
            <StatusDot className={dot} />
            <span className="font-medium text-foreground">{label}</span>
          </p>
        </ShopName>
        {canFix(shop) && (
          <Link href={`${SHOP_PATHS.register}/${uuid}`} className={buttonStyle('outline', 'h-11! bg-card px-4!')}>
            Fix details
          </Link>
        )}
      </div>
      {shop.status === ShopStatus.PENDING && (
        <p className="mt-4 flex gap-2.5 rounded-md bg-muted px-4 py-3 text-[15px]">
          <Lock aria-hidden="true" className="mt-0.5 size-4.5 shrink-0" />
          Your details are locked while we check your shop. If something is wrong, tell us when we call.
        </p>
      )}

      <div className="mt-6 grid gap-x-14 gap-y-8 border-t pt-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <FindUs shopUuid={uuid} details={details} change={changes.find(({ newAddress }) => newAddress)} canEdit={canEdit} />
        <OpenHours shop={shop} canEdit={canEdit} />
      </div>
    </div>
  );
}
