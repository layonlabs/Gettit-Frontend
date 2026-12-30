'use client';

import { ProductPicture } from '@/components/shared/product-picture';
import { Switch } from '@/components/ui/switch';
import { PRICE_UNIT_TEXT } from '@/data/products.data';
import { useProductSwitch } from '@/hooks/use-product-switch';
import type { ShopProduct } from '@/types/shop-product.types';

interface ProductHeadingProps {
  shopUuid: string;
  product: ShopProduct;
  canEdit: boolean;
}

export function ProductHeading({ shopUuid, product, canEdit }: ProductHeadingProps) {
  const { isOn, ...control } = useProductSwitch(shopUuid, product);
  const { name, imageUrl, priceUnit, items } = product;

  return (
    <div className="mt-1 mb-6 flex flex-wrap items-center gap-x-4 gap-y-3">
      <div className="relative grid h-18 w-21 shrink-0 place-items-center overflow-hidden rounded-md bg-muted sm:h-20 sm:w-23">
        <ProductPicture imageUrl={imageUrl} isOff={!isOn} className="h-15 sm:h-17" />
      </div>
      <div className="min-w-0 flex-1">
        <h1 className="text-2xl leading-tight font-semibold tracking-tight sm:text-[28px]">{name}</h1>
        <p className="text-muted-foreground max-sm:hidden">{PRICE_UNIT_TEXT[priceUnit].note}</p>
      </div>
      {items.some(({ pricePaise }) => pricePaise !== null) && (
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="text-[15px] text-muted-foreground">
            {isOn ? 'On' : 'Off'}
          </span>
          <Switch label={name} isOn={isOn} disabled={!canEdit} {...control} />
        </div>
      )}
      <p className="w-full text-[15px] text-muted-foreground sm:hidden">{PRICE_UNIT_TEXT[priceUnit].note}</p>
    </div>
  );
}
