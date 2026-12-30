import { BookOpen, Layers, type LucideIcon, Printer } from 'lucide-react';
import { PriceUnit } from '@/constants/product.constants';

export const PRODUCT_ICONS: Record<string, LucideIcon | undefined> = {
  Printing: Printer,
  Binding: BookOpen,
  Lamination: Layers,
};

export const PRICE_UNIT_TEXT: Record<PriceUnit, { each: string; note: string }> = {
  [PriceUnit.PAGE]: { each: 'a page', note: 'Type your price for one printed page. Paper printed on both sides is 2 pages.' },
  [PriceUnit.BOOK]: { each: 'a book', note: 'We work out each price from your 3 numbers. With ₹30 and ₹10 more, a 250-page book is ₹50.' },
  [PriceUnit.SHEET]: { each: 'a sheet', note: 'Type your price for one sheet.' },
};
