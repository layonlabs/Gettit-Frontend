'use client';

import { useCallback } from 'react';
import { LoadMore } from '@/components/shared/load-more';
import { useInfiniteList } from '@/hooks/use-infinite-list';
import { shopsApi } from '@/lib/api/shops.api';
import type { ListPage } from '@/types/list.types';
import type { ProductCard as Product } from '@/types/shop-product.types';
import { ProductCard } from './product-card';

interface ProductListProps {
  shopUuid: string;
  firstPage: ListPage<Product>;
  canEdit: boolean;
}

export function ProductList({ shopUuid, firstPage, canEdit }: ProductListProps) {
  const loadAfter = useCallback((after: string) => shopsApi.productsAfter(shopUuid, after), [shopUuid]);
  const { items, more } = useInfiniteList(firstPage, loadAfter);

  return (
    <>
      <ul className="mt-4 grid gap-3 sm:grid-cols-[repeat(auto-fill,minmax(15.5rem,1fr))] sm:gap-5">
        {items.map((product) => (
          <ProductCard key={product.uuid} shopUuid={shopUuid} product={product} canEdit={canEdit} />
        ))}
      </ul>
      <LoadMore {...more} />
    </>
  );
}
