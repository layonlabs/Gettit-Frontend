'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { PriceUnit } from '@/constants/product.constants';
import { BOOK_FIELDS } from '@/data/shop-products.data';
import { PRICE_UNIT_TEXT } from '@/data/products.data';
import { useLeaveGuard } from '@/hooks/use-leave-guard';
import { shopsApi } from '@/lib/api/shops.api';
import { failureMessage, showCount } from '@/lib/common.utils';
import { checkPrices, cleanPriceText, findUnusualPrices, groupItems, isEmptyPrice, isSamePrice, toPriceForm } from '@/lib/shop-prices.utils';
import type { PriceChange, PriceErrors, PriceField, PriceRowGroup, ShopProduct } from '@/types/shop-product.types';
import { PriceRow } from './price-row';

interface PriceEditorProps {
  shopUuid: string;
  firstProduct: ShopProduct;
  canEdit: boolean;
}

export function PriceEditor({ shopUuid, firstProduct, canEdit }: PriceEditorProps) {
  const [product, setProduct] = useState(firstProduct);
  const [form, setForm] = useState(() => toPriceForm(firstProduct.items));
  const [errors, setErrors] = useState<PriceErrors>({});
  const [unusual, setUnusual] = useState<{ changes: PriceChange[]; prices: { label: string; price: string }[] } | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const { uuid, name, items, priceUnit } = product;
  const isBook = priceUnit === PriceUnit.BOOK;
  const saved = toPriceForm(items);
  const changed = items.filter((item) => !isSamePrice(form[item.uuid], saved[item.uuid])).length;
  const guard = useLeaveGuard(changed > 0 && !isSaving);

  function change(itemUuid: string, field: PriceField, value: string, isAvailable: boolean) {
    setForm((current) => ({ ...current, [itemUuid]: { ...current[itemUuid], [field]: value, isAvailable } }));
    setErrors((current) => ({ ...current, [itemUuid]: { ...current[itemUuid], [field]: undefined } }));
  }

  function switchRow(cells: PriceRowGroup['rows'][number]['cells'], isAvailable: boolean) {
    setForm((current) => ({ ...current, ...Object.fromEntries(cells.map(({ item }) => [item.uuid, { ...current[item.uuid], isAvailable }])) }));
  }

  async function save(changes: PriceChange[]) {
    setIsSaving(true);
    try {
      const next = await shopsApi.savePrices(shopUuid, uuid, changes);
      setProduct(next);
      setForm(toPriceForm(next.items));
      toast.success(`${name} prices saved.`, { id: ToastId.PRICES });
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
    if (result.changes.length === 0) return;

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
      <p className="mb-4 text-[15px]">{PRICE_UNIT_TEXT[priceUnit].note}</p>
      <div className="grid items-start gap-4 lg:gap-5 min-[90rem]:grid-cols-[repeat(auto-fit,minmax(28rem,1fr))]">
        {groupItems(product, isBook).map((group) => (
          <section key={group.title} aria-label={group.title || name} className="overflow-hidden rounded-md bg-card text-card-foreground shadow-sm">
            {group.title && <h2 className="border-b px-5 py-3.5 text-[17px] font-semibold">{group.title}</h2>}
            <ul className="divide-y">
              {group.rows.map(({ title, cells }) => {
                const priced = cells.filter(({ item }) => !isEmptyPrice(form[item.uuid]));
                const isOn = priced.some(({ item }) => form[item.uuid].isAvailable);
                return (
                  <PriceRow
                    key={title}
                    title={title}
                    isOffered={priced.length > 0}
                    isOn={isOn}
                    canEdit={canEdit}
                    onSwitch={() => switchRow(priced, !isOn)}
                    fields={cells.flatMap(({ label, item }) =>
                      (isBook ? BOOK_FIELDS : [{ field: 'price' as const, label, prefix: '₹' }]).map(({ field, ...text }) => ({
                        ...text,
                        id: `${item.uuid}-${field}`,
                        value: form[item.uuid][field],
                        error: errors[item.uuid]?.[field],
                        onChange: (value: string) => change(item.uuid, field, cleanPriceText(field, value, form[item.uuid][field]), isOn || priced.length === 0),
                      })),
                    )}
                  />
                );
              })}
            </ul>
          </section>
        ))}
      </div>

      {changed > 0 && (
        <div className="sticky bottom-[calc(4.5rem+env(safe-area-inset-bottom))] z-10 mt-5 flex items-center justify-between gap-4 rounded-md border bg-card py-3 pr-3 pl-5 text-card-foreground shadow-lg lg:bottom-5">
          <p role="status" className="font-medium">
            {showCount(changed, 'change')} not saved
          </p>
          <Button type="submit" isBusy={isSaving} busyText="Saving…" className="h-11!">
            Save
          </Button>
        </div>
      )}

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
        <ModalFooter>
          <Button variant="outline" className="bg-card" disabled={isSaving} onClick={closeQuestion}>
            Change them
          </Button>
          <Button isBusy={isSaving} busyText="Saving…" onClick={() => unusual && void save(unusual.changes)}>
            Yes, save
          </Button>
        </ModalFooter>
      </Modal>

      <Modal isOpen={guard.isAsking} onClose={guard.stay} title="Leave without saving?" subtitle={name}>
        <ModalBody>
          <p>The prices you just typed will be lost.</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="outline" className="bg-card" onClick={guard.leave}>
            Leave
          </Button>
          <Button onClick={guard.stay}>Stay here</Button>
        </ModalFooter>
      </Modal>
    </form>
  );
}
