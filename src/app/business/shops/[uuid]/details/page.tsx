import { Lock, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SpotMap } from '@/components/address/spot-map';
import { buttonStyle } from '@/components/ui/button';
import { StatusDot } from '@/components/ui/status-dot';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { joinFilled } from '@/lib/common.utils';
import { canFix, isOwner, loadShopDetails, loadShopPhotos, requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { getShopLabel } from '@/lib/shop-opening.utils';
import { OpenHours } from './_components/open-hours';
import { ShopPhotos } from './_components/shop-photos';

export const metadata: Metadata = buildPrivateMetadata('My shop');

export default async function MyShopPage({ params }: { params: Promise<{ uuid: string }> }) {
  await requireShopOwner();
  const { uuid } = await params;
  const [shop, saved, photos] = await Promise.all([requireMyShop(uuid), loadShopDetails(uuid), loadShopPhotos(uuid)]);
  const { phone, addressLine1, addressLine2, area, city, pincode, latitude, longitude } = saved;
  const { label, dot } = getShopLabel(shop);
  const contacts = [
    { label: 'Address', icon: MapPin, text: joinFilled([addressLine1, addressLine2, area, `${city} ${pincode}`]) },
    { label: 'Phone', icon: Phone, text: showMobile(phone) },
  ];

  return (
    <div>
      <ShopPhotos shop={shop} photos={photos} canEdit={isOwner(shop)} />

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:mt-6">
        <div className="min-w-0">
          <h1 className="text-[28px] leading-tight font-semibold tracking-tight wrap-anywhere lg:text-[34px]">{shop.name}</h1>
          <p className="mt-1 flex flex-wrap items-center gap-x-2 text-muted-foreground">
            {joinFilled([area, city])}
            <StatusDot className={dot} />
            <span className="font-medium text-foreground">{label}</span>
          </p>
        </div>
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
        <section aria-labelledby="place-title">
          <h2 id="place-title" className="flex min-h-11 items-center text-xl font-semibold tracking-tight">
            Find us
          </h2>
          <SpotMap latitude={latitude} longitude={longitude} className="mt-1.5 h-48 overflow-hidden rounded-md sm:h-56" />
          <dl className="mt-4 grid gap-3">
            {contacts.map(({ label: name, icon: Icon, text }) => (
              <div key={name} className="flex gap-3">
                <dt>
                  <Icon aria-hidden="true" className="mt-0.5 size-5 text-muted-foreground" />
                  <span className="sr-only">{name}</span>
                </dt>
                <dd className="min-w-0 wrap-anywhere tabular-nums">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
        <OpenHours shop={shop} canEdit={shop.status === ShopStatus.APPROVED && isOwner(shop)} />
      </div>
    </div>
  );
}
