import { ChevronLeft } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { isOwner, requireMyShop } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { loadShopProduct } from '@/lib/shop-products';
import { PriceEditor } from './_components/price-editor';
import { ProductHeading } from './_components/product-heading';

interface ShopProductPageProps {
  params: Promise<{ uuid: string; productUuid: string }>;
}

export async function generateMetadata({ params }: ShopProductPageProps): Promise<Metadata> {
  const { uuid, productUuid } = await params;
  const { name } = await loadShopProduct(uuid, productUuid);
  return buildPrivateMetadata(`${name} prices`);
}

export default async function ShopProductPage({ params }: ShopProductPageProps) {
  await requireShopOwner();
  const { uuid, productUuid } = await params;
  const [shop, product] = await Promise.all([requireMyShop(uuid), loadShopProduct(uuid, productUuid)]);
  const canEdit = isOwner(shop);

  return (
    <>
      <Link
        href={`${SHOP_PATHS.shops}/${uuid}/products`}
        className="-ml-1.5 inline-flex lg:hidden min-h-11 items-center gap-1 rounded-md pr-2 font-semibold hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring"
      >
        <ChevronLeft aria-hidden="true" className="size-5" />
        Products
      </Link>
      <ProductHeading shopUuid={uuid} product={product} canEdit={canEdit} />
      <PriceEditor shopUuid={uuid} firstProduct={product} canEdit={canEdit} />
    </>
  );
}
