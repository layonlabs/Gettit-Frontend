'use client';

import { PRODUCT_ICONS } from '@/data/products.data';
import { useInfiniteList } from '@/hooks/use-infinite-list';
import { adminApi } from '@/lib/api/admin.api';
import type { ListPage } from '@/types/list.types';
import type { ProductName } from '@/types/product.types';
import { LinkTabs } from './link-tabs';
import { LoadMore } from './load-more';

interface ProductTabsProps {
  path: string;
  firstPage: ListPage<ProductName>;
  open: ProductName;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}

export function ProductTabs({ path, firstPage, open, skeleton, children }: ProductTabsProps) {
  const { items, more } = useInfiniteList(firstPage, adminApi.productsAfter);
  const products = items.some(({ uuid }) => uuid === open.uuid) ? items : [open, ...items];
  const linkTo = (uuid: string) => `${path}?${new URLSearchParams({ product: uuid })}`;
  const tabs = products.map(({ uuid, name }) => {
    const Icon = PRODUCT_ICONS[name];
    return { label: name, href: linkTo(uuid), icon: Icon && <Icon aria-hidden="true" className="size-5 max-sm:hidden" /> };
  });

  return (
    <LinkTabs label="Products" tabs={tabs} current={linkTo(open.uuid)} skeleton={skeleton} end={<LoadMore {...more} className="min-h-11 shrink-0 px-3 whitespace-nowrap" />}>
      {children}
    </LinkTabs>
  );
}
