import { PAISE_PER_RUPEE } from '@/constants/app.constants';
import { NON_DIGIT_PATTERN, NOT_PRICE_PATTERN, PLAIN_WORD_START_PATTERN, PRICE_TYPING_PATTERN } from '@/constants/patterns.constants';
import { PRICE_WARNINGS, PriceUnit } from '@/constants/product.constants';
import { PRICE_UNIT_TEXT } from '@/data/products.data';
import type { PriceChange, PriceErrors, PriceField, PriceFields, PriceForm, PriceTable, ProductCard, ShopItem, ShopProduct } from '@/types/shop-product.types';
import { PRICE_SCHEMAS } from '@/validators/shop-product.validators';
import { showCount } from './common.utils';

const showRupees = (paise: number | null) => (paise === null ? '' : paise % PAISE_PER_RUPEE === 0 ? String(paise / PAISE_PER_RUPEE) : (paise / PAISE_PER_RUPEE).toFixed(2));

export function toPriceForm(items: ShopItem[]): PriceForm {
  return Object.fromEntries(
    items.map(({ uuid, pricePaise, extraPricePaise, maxPages, isAvailable }) => [
      uuid,
      { price: showRupees(pricePaise), extra: showRupees(extraPricePaise), maxPages: maxPages === null ? '' : String(maxPages), isAvailable },
    ]),
  );
}

export function cleanPriceText(field: PriceField, typed: string, current: string): string {
  if (field === 'maxPages') return typed.replace(NON_DIGIT_PATTERN, '');
  const price = typed.replace(NOT_PRICE_PATTERN, '');
  return PRICE_TYPING_PATTERN.test(price) ? price : current;
}

export const isEmptyPrice = ({ price, extra, maxPages }: PriceFields) => !`${price}${extra}${maxPages}`.trim();

const joinNames = (names: string[]) => names.map((name, index) => (index ? name.replace(PLAIN_WORD_START_PATTERN, (letter) => letter.toLowerCase()) : name)).join(' ');

export function toPriceTable({ items, optionNames }: Pick<ShopProduct, 'items' | 'optionNames'>, isBook: boolean): PriceTable {
  const names = isBook ? optionNames : optionNames.slice(0, -1);
  const column = isBook ? undefined : optionNames.at(-1);
  const columnOf = (item: ShopItem) => (column ? item.options[column] : '');
  const columns = [...new Set(items.map(columnOf))];
  const rows = Map.groupBy(items, (item) => joinNames(names.map((name) => item.options[name])));

  return {
    columns,
    rows: [...rows].map(([title, rowItems]) => ({ title, items: columns.map((label) => rowItems.find((item) => columnOf(item) === label)) })),
  };
}

export function describeCard({ priceUnit, fromPaise, pricedCount, onCount }: ProductCard, isOn: boolean): { price: string; note: string } {
  if (fromPaise === null) return { price: 'No prices yet', note: 'Not offered' };
  const counted = showCount(pricedCount, 'price');
  return { price: `From ₹${showRupees(fromPaise)} ${PRICE_UNIT_TEXT[priceUnit].each}`, note: !isOn ? 'Off' : onCount === pricedCount ? `${counted} on` : `${onCount} of ${counted} on` };
}

export function checkPrices(form: PriceForm, saved: PriceForm, isBook: boolean) {
  const errors: PriceErrors = {};
  const changes: PriceChange[] = [];

  for (const [itemUuid, fields] of Object.entries(form)) {
    if (isSamePrice(fields, saved[itemUuid])) continue;
    if (isEmptyPrice(fields)) {
      changes.push({ itemUuid, pricePaise: null, extraPricePaise: null, maxPages: null, isAvailable: true });
      continue;
    }
    const read = (field: PriceField) => {
      const result = PRICE_SCHEMAS[field].safeParse(fields[field]);
      if (!result.success) errors[itemUuid] = { ...errors[itemUuid], [field]: result.error.issues[0].message };
      return result.data ?? 0;
    };
    const toPaise = (rupees: number) => Math.round(rupees * PAISE_PER_RUPEE);
    changes.push({
      itemUuid,
      pricePaise: toPaise(read('price')),
      extraPricePaise: isBook ? toPaise(read('extra')) : null,
      maxPages: isBook ? read('maxPages') : null,
      isAvailable: fields.isAvailable,
    });
  }
  return { errors, changes };
}

export function isSamePrice(a: PriceFields, b: PriceFields): boolean {
  if (isEmptyPrice(a) && isEmptyPrice(b)) return true;
  return a.price.trim() === b.price && a.extra.trim() === b.extra && a.maxPages.trim() === b.maxPages && a.isAvailable === b.isAvailable;
}

export function findUnusualPrices({ items, optionNames, priceUnit }: ShopProduct, changes: PriceChange[]): { label: string; price: string }[] {
  const { each } = PRICE_UNIT_TEXT[priceUnit];
  return changes.flatMap(({ itemUuid, pricePaise, extraPricePaise }) => {
    const options = items.find(({ uuid }) => uuid === itemUuid)!.options;
    const label = optionNames.map((name) => options[name]).join(', ');
    const price = `₹${showRupees(pricePaise)} ${priceUnit === PriceUnit.BOOK ? 'for the first 100 pages' : each}`;
    return [
      ...(pricePaise && pricePaise > PRICE_WARNINGS[priceUnit] * PAISE_PER_RUPEE ? [{ label, price }] : []),
      ...(extraPricePaise && extraPricePaise > PRICE_WARNINGS.extra * PAISE_PER_RUPEE ? [{ label, price: `₹${showRupees(extraPricePaise)} more for every 100 pages` }] : []),
    ];
  });
}
