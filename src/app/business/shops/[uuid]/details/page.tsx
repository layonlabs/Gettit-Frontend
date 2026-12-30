import { Lock, MapPin, Phone } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ShopCard } from '@/components/shared/shop-card';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopStatus } from '@/constants/shop.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { joinFilled } from '@/lib/common.utils';
import { canFix, isOwner, loadShopDetails, requireMyShop } from '@/lib/my-shops';
import { showMobile } from '@/lib/phone.utils';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { ShopTiming } from './_components/shop-timing';

export const metadata: Metadata = buildPrivateMetadata('Shop details');

export default async function ShopDetailsPage({ params }: { params: Promise<{ uuid: string }> }) {
  await requireShopOwner();
  const { uuid } = await params;
  const [shop, saved] = await Promise.all([requireMyShop(uuid), loadShopDetails(uuid)]);
  const { phone, addressLine1, addressLine2, area, city, pincode } = saved;
  const details = [
    { label: 'Phone', icon: Phone, text: showMobile(phone) },
    { label: 'Address', icon: MapPin, text: joinFilled([addressLine1, addressLine2, area, `${city} ${pincode}`]) },
  ];

  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_23.75rem] lg:gap-8">
      <div>
        <div className="flex min-h-11 items-center justify-between gap-4">
          <h1 className="text-xl font-semibold tracking-tight">Shop details</h1>
          {canFix(shop) && (
            <Link href={`${SHOP_PATHS.register}/${shop.uuid}`} className={buttonStyle('outline', 'h-11! bg-card px-4!')}>
              Fix details
            </Link>
          )}
        </div>
        {shop.status === ShopStatus.PENDING && (
          <p className="mt-3 flex gap-2.5 rounded-md border bg-card px-5 py-3.5 text-[15px] text-card-foreground">
            <Lock aria-hidden="true" className="mt-0.5 size-4.5 shrink-0" />
            Locked while we check your shop. If something is wrong, tell us when we call.
          </p>
        )}
        <dl className="mt-4 divide-y rounded-md border bg-card px-5 text-card-foreground">
          {details.map(({ label, icon: Icon, text }) => (
            <div key={label} className="grid grid-cols-[auto_1fr] gap-x-3 py-3.5">
              <Icon aria-hidden="true" className="row-span-2 mt-0.5 size-4.5 text-muted-foreground" />
              <dt className="text-sm text-muted-foreground">{label}</dt>
              <dd className="font-medium wrap-anywhere tabular-nums">
                {text}
              </dd>
            </div>
          ))}
        </dl>
        <ShopTiming shop={shop} canEdit={shop.status === ShopStatus.APPROVED && isOwner(shop)} />
      </div>
      <aside className="hidden lg:block">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">How customers will see you</h2>
        <ShopCard shop={{ ...shop, ...saved }} isOpen={shop.opening?.isOpen} />
      </aside>
    </div>
  );
}
