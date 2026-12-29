import { ShopCard } from '@/components/shared/shop-card';
import { SHOP_NEXT_STEPS } from '@/data/shops.data';
import { showMobile } from '@/lib/phone.utils';
import type { MyShop } from '@/types/shop.types';

interface ShopWaitingProps {
  shop: MyShop;
  ownerName: string;
}

export function ShopWaiting({ shop, ownerName }: ShopWaitingProps) {
  return (
    <div className="mx-auto w-full max-w-115">
      <h1 className="text-[26px] leading-tight font-semibold tracking-tight lg:text-3xl">
        We&apos;re checking your shop
      </h1>
      <p className="mt-1.5 mb-6 text-muted-foreground">
        Thank you, {ownerName}. We&apos;ll call you on <span className="whitespace-nowrap">{showMobile(shop.phone)}</span>.
      </p>
      <div className="mb-7">
        <ShopCard shop={shop} />
      </div>
      <ol>
        {SHOP_NEXT_STEPS.map(({ title, text }, index) => (
          <li key={title} className="relative flex gap-3.5 pb-5 not-last:before:absolute not-last:before:top-4 not-last:before:-bottom-1 not-last:before:left-1.75 not-last:before:w-0.5 not-last:before:bg-border">
            <span
              aria-hidden="true"
              className={`relative mt-1 size-4 shrink-0 rounded-full border-2 ${index === 0 ? 'border-scene-accent bg-scene-accent' : 'border-input bg-background'}`}
            />
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-[15px] text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
