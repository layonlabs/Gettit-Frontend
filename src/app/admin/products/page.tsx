import type { Metadata } from 'next';
import { NoProducts } from '@/components/shared/no-products';
import { ProductSkeleton } from '@/components/shared/page-skeletons';
import { ProductTabs } from '@/components/shared/product-tabs';
import { UserRole } from '@/constants/auth.constants';
import { ADMIN_PATHS } from '@/constants/paths.constants';
import { loadProduct, loadProductNames } from '@/lib/admin-products';
import { requireRole } from '@/lib/auth-guard';
import { loadOpenProduct } from '@/lib/open-product';
import { buildPrivateMetadata } from '@/lib/seo.utils';
import { AdminShell } from '../_components/admin-shell';
import { ProductEditor } from './_components/product-editor';

export const metadata: Metadata = buildPrivateMetadata('Products');

export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const user = await requireRole(UserRole.ADMIN);
  const { products, hasMore, product } = await loadOpenProduct((await searchParams).product, loadProductNames, loadProduct);

  return (
    <AdminShell user={user}>
      <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
      <p className="text-muted-foreground">Choose what shops can sell. Each shop sets its own prices.</p>
      {product ? (
        <ProductTabs path={ADMIN_PATHS.products} firstPage={{ items: products, hasMore }} open={product} skeleton={<ProductSkeleton />}>
          <ProductEditor key={product.uuid} firstProduct={product} />
        </ProductTabs>
      ) : (
        <NoProducts text="Shops can set prices after the first products are added." />
      )}
    </AdminShell>
  );
}
