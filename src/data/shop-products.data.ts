import type { PriceField } from '@/types/shop-product.types';

export const BOOK_FIELDS: { field: PriceField; label: string; prefix?: string; suffix?: string }[] = [
  { field: 'price', label: 'First 100 pages', prefix: '₹' },
  { field: 'extra', label: 'Every 100 more', prefix: '+ ₹' },
  { field: 'maxPages', label: 'Biggest book', suffix: 'pages' },
];
