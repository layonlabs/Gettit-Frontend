import { ShopCard } from '@/components/shared/shop-card';
import { ShopStatus } from '@/constants/shop.constants';
import { SHOP_STATUS_TEXT } from '@/data/shops.data';
import type { MyShop } from '@/types/shop.types';

export function ShopList({ shops }: { shops: MyShop[] }) {
  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight">{shops.length > 1 ? 'Your shops' : 'Your shop'}</h1>
      <ul className="mt-6 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {shops.map((shop) => (
          <li key={shop.uuid}>
            <p className="mb-2 font-medium">{SHOP_STATUS_TEXT[shop.status]}</p>
            {shop.rejectionReason && shop.status === ShopStatus.REJECTED && <p className="mb-3 wrap-anywhere text-muted-foreground">{shop.rejectionReason}</p>}
            <ShopCard shop={shop} />
          </li>
        ))}
      </ul>
    </>
  );
}
