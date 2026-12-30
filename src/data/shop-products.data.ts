import type { PriceField } from '@/types/shop-product.types';

export const RATE_CARD = [
  { title: 'A4 printing', text: 'Black and white, a page' },
  { title: 'A4 colour', text: 'A page' },
  { title: 'Spiral binding', text: 'First 100 pages' },
];

export const BOOK_FIELDS: { field: PriceField; label: string; example: string; prefix?: string; suffix?: string }[] = [
  { field: 'price', label: 'First 100 pages', example: 'e.g. 30', prefix: '₹' },
  { field: 'extra', label: 'Every 100 more', example: 'e.g. 10', prefix: '+ ₹' },
  { field: 'maxPages', label: 'Biggest book', example: 'e.g. 500', suffix: 'pages' },
];
