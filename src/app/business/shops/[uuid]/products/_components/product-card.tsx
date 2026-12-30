'use client';

import Link from 'next/link';
import { ProductPicture } from '@/components/shared/product-picture';
import { Switch } from '@/components/ui/switch';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { useProductSwitch } from '@/hooks/use-product-switch';
import { describeCard } from '@/lib/shop-prices.utils';
import type { ProductCard as Product } from '@/types/shop-product.types';

interface ProductCardProps {
  shopUuid: string;
  product: Product;
  canEdit: boolean;
}

export function ProductCard({ shopUuid, product, canEdit }: ProductCardProps) {
  const { isOn, ...control } = useProductSwitch(shopUuid, product);
  const { uuid, name, imageUrl, pricedCount } = product;
  const { price, note } = describeCard(product, isOn);
  const action = !canEdit ? 'See prices' : pricedCount ? 'Edit prices' : 'Add prices';

  return (
    <li className="relative grid grid-cols-[6.5rem_minmax(0,1fr)] overflow-hidden rounded-md border bg-card text-card-foreground sm:grid-cols-1">
      <div className="relative grid place-items-center bg-muted sm:h-41">
        <ProductPicture imageUrl={imageUrl} isOff={!isOn} className="h-19 sm:h-32" />
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex min-h-17 flex-1 items-center gap-3 px-4 pt-2 sm:min-h-21 sm:px-5 sm:py-3">
          <div className="min-w-0 flex-1">
            <h2 className="text-lg leading-snug font-semibold wrap-anywhere">{name}</h2>
            <p className="text-[15px] text-muted-foreground">{price}</p>
          </div>
          {pricedCount > 0 && (
            <span className="relative z-1">
              <Switch label={name} isOn={isOn} disabled={!canEdit} {...control} />
            </span>
          )}
        </div>
        <div className="flex min-h-11 items-center justify-between gap-3 px-4 text-[15px] sm:min-h-13 sm:border-t sm:px-5">
          <span className="text-muted-foreground">{note}</span>
          <Link
            href={`${SHOP_PATHS.shops}/${shopUuid}/products/${uuid}`}
            aria-label={`${action}, ${name}`}
            className="font-semibold whitespace-nowrap after:absolute after:inset-0 hover:underline hover:underline-offset-4 focus-visible:outline-none focus-visible:after:rounded-md focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
          >
            {action}
          </Link>
        </div>
      </div>
    </li>
  );
}
