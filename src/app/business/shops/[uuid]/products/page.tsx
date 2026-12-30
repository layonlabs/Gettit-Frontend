import type { Metadata } from 'next';
import { NoProducts } from '@/components/shared/no-products';
import { requireShopOwner } from '@/lib/auth-guard';
import { isOwner, requireMyShop } from '@/lib/my-shops';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { loadShopProducts } from '@/lib/shop-products';
import { OpeningBox } from '../../../_components/opening-box';
import { ProductCard } from './_components/product-card';

export const metadata: Metadata = buildPrivateMetadata('Products');

export default async function ShopProductsPage({ params }: { params: Promise<{ uuid: string }> }) {
  await requireShopOwner();
  const { uuid } = await params;
  const [shop, { products }] = await Promise.all([requireMyShop(uuid), loadShopProducts(uuid)]);
  const canEdit = isOwner(shop);

  return (
    <div className="grid gap-7 lg:gap-9">
      {shop.opening && <OpeningBox shop={shop} opening={shop.opening} canEdit={canEdit} />}
      <section>
        <h1 className="text-xl font-semibold tracking-tight">What you sell</h1>
        {products.length === 0 ? (
          <NoProducts text="You can set your prices here soon." />
        ) : (
          <ul className="mt-4 grid gap-3 sm:grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] sm:gap-5">
            {products.map((product) => (
              <ProductCard key={product.uuid} shopUuid={uuid} product={product} canEdit={canEdit} />
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
