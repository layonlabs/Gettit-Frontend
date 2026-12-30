'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { PriceUnit } from '@/constants/product.constants';
import { PRICE_UNIT_TEXT } from '@/data/products.data';
import { BOOK_FIELDS } from '@/data/shop-products.data';
import { useLeaveGuard } from '@/hooks/use-leave-guard';
import { shopsApi } from '@/lib/api/shops.api';
import { failureMessage } from '@/lib/common.utils';
import { checkPrices, cleanPriceText, findUnusualPrices, isEmptyPrice, isSamePrice, toPriceForm, toPriceTable } from '@/lib/shop-prices.utils';
import type { PriceChange, PriceErrors, PriceField, ShopItem, ShopProduct } from '@/types/shop-product.types';
import { PriceRow } from './price-row';

const PRICE_LAYOUTS: Record<number, string> = {
  1: 'md:grid-cols-[repeat(2,minmax(0,1fr))_6rem]',
  2: 'md:grid-cols-[repeat(3,minmax(0,1fr))_6rem]',
  3: 'md:grid-cols-[repeat(4,minmax(0,1fr))_6rem]',
  4: 'md:grid-cols-[repeat(5,minmax(0,1fr))_6rem]',
};

interface PriceEditorProps {
  shopUuid: string;
  firstProduct: ShopProduct;
  canEdit: boolean;
}

export function PriceEditor({ shopUuid, firstProduct, canEdit }: PriceEditorProps) {
  const router = useRouter();
  const [product, setProduct] = useState(firstProduct);
  const [form, setForm] = useState(() => toPriceForm(firstProduct.items));
  const [errors, setErrors] = useState<PriceErrors>({});
  const [unusual, setUnusual] = useState<{ changes: PriceChange[]; prices: { label: string; price: string }[] } | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { uuid, name, items, priceUnit } = product;
  const isBook = priceUnit === PriceUnit.BOOK;
  const saved = toPriceForm(items);
  const isChanged = items.some((item) => !isSamePrice(form[item.uuid], saved[item.uuid]));
  const guard = useLeaveGuard(isChanged && !isSaving);
  const table = toPriceTable(product, isBook);
  const fields = isBook ? BOOK_FIELDS : table.columns.map((label) => ({ field: 'price' as const, label, example: PRICE_UNIT_TEXT[priceUnit].example, prefix: '₹' }));
  const layout = PRICE_LAYOUTS[fields.length] ?? PRICE_LAYOUTS[2];

  function change(itemUuid: string, field: PriceField, value: string, isAvailable: boolean) {
    setForm((current) => ({ ...current, [itemUuid]: { ...current[itemUuid], [field]: value, isAvailable } }));
    setErrors((current) => ({ ...current, [itemUuid]: { ...current[itemUuid], [field]: undefined } }));
  }

  function switchRow(rowItems: ShopItem[], isAvailable: boolean) {
    setForm((current) => ({ ...current, ...Object.fromEntries(rowItems.map((item) => [item.uuid, { ...current[item.uuid], isAvailable }])) }));
  }

  async function save(changes: PriceChange[]) {
    setIsSaving(true);
    try {
      const next = await shopsApi.savePrices(shopUuid, uuid, changes);
      setProduct(next);
      setForm(toPriceForm(next.items));
      toast.success(`${name} prices saved.`, { id: ToastId.PRICES });
      router.refresh();
    } catch (failure) {
      toast.error(failureMessage(failure), { id: ToastId.PRICES });
    } finally {
      setIsSaving(false);
      setIsAsking(false);
    }
  }

  function submit(event: React.SubmitEvent) {
    event.preventDefault();
    if (isSaving) return;
    const result = checkPrices(form, saved, isBook);
    setErrors(result.errors);
    const [wrongItem] = items.filter((item) => result.errors[item.uuid]);
    if (wrongItem) return document.getElementById(`${wrongItem.uuid}-${Object.keys(result.errors[wrongItem.uuid])[0]}`)?.focus();
    if (result.changes.length === 0) return void toast.success('Your prices are already saved.', { id: ToastId.PRICES });

    const prices = findUnusualPrices(product, result.changes);
    if (prices.length === 0) return void save(result.changes);
    setUnusual({ changes: result.changes, prices });
    setIsAsking(true);
  }

  const closeQuestion = () => {
    if (!isSaving) setIsAsking(false);
  };

  return (
    <form noValidate onSubmit={submit}>
      <div className="overflow-hidden rounded-md border bg-card text-card-foreground">
        <div aria-hidden="true" className={`hidden gap-x-4 border-b bg-muted px-5 py-3 text-sm font-semibold text-muted-foreground md:grid ${layout}`}>
          <span>Type</span>
          {fields.map(({ label }) => (
            <span key={label}>{label}</span>
          ))}
          <span className="text-right">Status</span>
        </div>
        <ul className="divide-y">
          {table.rows.map(({ title, items: rowItems }) => {
            const offered = rowItems.filter((item) => !!item);
            const priced = offered.filter(({ uuid: itemUuid }) => !isEmptyPrice(form[itemUuid]));
            const isOn = priced.some(({ uuid: itemUuid }) => form[itemUuid].isAvailable);
            return (
              <PriceRow
                key={title}
                title={title}
                layout={layout}
                isOffered={priced.length > 0}
                isOn={isOn}
                canEdit={canEdit}
                onSwitch={() => switchRow(priced, !isOn)}
                fields={fields.map(({ field, ...text }, index) => {
                  const item = rowItems[isBook ? 0 : index];
                  return (
                    item && {
                      ...text,
                      id: `${item.uuid}-${field}`,
                      value: form[item.uuid][field],
                      error: errors[item.uuid]?.[field],
                      onChange: (value: string) => change(item.uuid, field, cleanPriceText(field, value, form[item.uuid][field]), isOn || priced.length === 0),
                    }
                  );
                })}
              />
            );
          })}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <p className="text-[15px] text-muted-foreground">{canEdit ? "Leave a price empty if you don't offer it." : 'Only the owner can change prices.'}</p>
        {canEdit && (
          <Button type="submit" isBusy={isSaving} busyText="Saving…" className="max-sm:w-full">
            Save prices
          </Button>
        )}
      </div>

      <Modal isOpen={isAsking} onClose={closeQuestion} title="Are these prices right?" subtitle="They are higher than usual.">
        <ModalBody>
          <ul className="divide-y">
            {unusual?.prices.map(({ label, price }) => (
              <li key={`${label} ${price}`} className="py-2.5 first:pt-0 last:pb-0">
                <span className="block text-[15px] text-muted-foreground">{label}</span>
                <span className="font-semibold">{price}</span>
              </li>
            ))}
          </ul>
        </ModalBody>
        <ModalFooter cancelText="Change them" isBusy={isSaving} onCancel={closeQuestion}>
          <Button isBusy={isSaving} busyText="Saving…" onClick={() => unusual && void save(unusual.changes)}>
            Yes, save
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={guard.isAsking} onClose={guard.stay} title="Leave without saving?" subtitle={name}>
        <ModalBody>
          <p>The prices you just typed will be lost.</p>
        </ModalBody>
        <ModalFooter cancelText="Leave" onCancel={guard.leave}>
          <Button onClick={guard.stay}>Stay here</Button>
        </ModalFooter>
      </Modal>
    </form>
  );
}
