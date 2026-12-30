import { PRODUCT_ICONS } from '@/data/products.data';
import type { ProductName } from '@/types/product.types';
import { LinkTabs } from './link-tabs';

interface ProductTabsProps {
  path: string;
  products: ProductName[];
  openUuid: string;
  skeleton: React.ReactNode;
  children: React.ReactNode;
}

export function ProductTabs({ path, products, openUuid, skeleton, children }: ProductTabsProps) {
  const linkTo = (uuid: string) => `${path}?${new URLSearchParams({ product: uuid })}`;
  const tabs = products.map(({ uuid, name }) => {
    const Icon = PRODUCT_ICONS[name];
    return { label: name, href: linkTo(uuid), icon: Icon && <Icon aria-hidden="true" className="size-5 max-sm:hidden" /> };
  });

  return (
    <LinkTabs label="Products" tabs={tabs} current={linkTo(openUuid)} skeleton={skeleton}>
      {children}
    </LinkTabs>
  );
}
