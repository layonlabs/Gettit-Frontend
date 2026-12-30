import type { ProductName } from '@/types/product.types';

export async function loadOpenProduct<T>(asked: string | string[] | undefined, loadNames: () => Promise<{ products: ProductName[] }>, loadOne: (uuid: string) => Promise<T>) {
  const [{ products }, askedProduct] = await Promise.all([loadNames(), typeof asked === 'string' ? loadOne(asked) : undefined]);
  const product = askedProduct ?? (products.length > 0 ? await loadOne(products[0].uuid) : undefined);
  return { products, product };
}
