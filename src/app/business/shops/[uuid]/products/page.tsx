import type { Metadata } from 'next';
import { NoProducts } from '@/components/shared/no-products';
import { PriceRowsSkeleton } from '@/components/shared/page-skeletons';
import { ProductTabs } from '@/components/shared/product-tabs';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { ShopMemberRole } from '@/constants/shop.constants';
import { requireShopOwner } from '@/lib/auth-guard';
import { requireMyShop } from '@/lib/my-shops';
import { loadOpenProduct } from '@/lib/open-product';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { loadShopProduct, loadShopProductNames } from '@/lib/shop-products';
import { PriceEditor } from './_components/price-editor';

export const metadata: Metadata = buildPrivateMetadata('Products');

interface ShopProductsPageProps {
  params: Promise<{ uuid: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ShopProductsPage({ params, searchParams }: ShopProductsPageProps) {
  await requireShopOwner();
  const [{ uuid: shopUuid }, { product: asked }] = await Promise.all([params, searchParams]);
  const [{ memberRole }, { products, product }] = await Promise.all([
    requireMyShop(shopUuid),
    loadOpenProduct(
      asked,
      () => loadShopProductNames(shopUuid),
      (uuid) => loadShopProduct(shopUuid, uuid),
    ),
  ]);
  const isOwner = memberRole === ShopMemberRole.OWNER;

  return (
    <>
      <h1 className="text-xl font-semibold tracking-tight">Products and prices</h1>
      <p className="text-muted-foreground">{isOwner ? "Leave a box empty if you don't offer it." : 'Only the owner can change prices.'}</p>
      {product ? (
        <ProductTabs path={`${SHOP_PATHS.shops}/${shopUuid}/products`} products={products} openUuid={product.uuid} skeleton={<PriceRowsSkeleton />}>
          <PriceEditor key={product.uuid} shopUuid={shopUuid} firstProduct={product} canEdit={isOwner} />
        </ProductTabs>
      ) : (
        <NoProducts text="You can set your prices here soon." />
      )}
    </>
  );
}
