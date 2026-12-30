'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { SwitchRow } from '@/components/shared/switch-row';
import { Modal } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { PRODUCT_LIMITS } from '@/constants/product.constants';
import { OPTION_TEXT, OTHER_CHOICE_EXAMPLE } from '@/data/admin-products.data';
import { adminApi } from '@/lib/api/admin.api';
import { failureMessage } from '@/lib/common.utils';
import type { AdminProduct, ChoiceSwitch, ProductChoice, ProductOption } from '@/types/product.types';
import { choiceNameSchema } from '@/validators/admin-product.validators';
import { AddForm } from './add-form';
import { ListCard } from './list-card';
import { ProductImage } from './product-image';
import { TurnOffQuestion } from './turn-off-question';

const readOption = (option: string) => ({ add: `Add to ${option}`, example: OTHER_CHOICE_EXAMPLE, hint: undefined, ...OPTION_TEXT[option] });

export function ProductEditor({ firstProduct }: { firstProduct: AdminProduct }) {
  const [product, setProduct] = useState(firstProduct);
  const [switching, setSwitching] = useState<ChoiceSwitch | null>(null);
  const [turningOff, setTurningOff] = useState<ChoiceSwitch | null>(null);
  const [adding, setAdding] = useState<string | null>(null);
  const [open, setOpen] = useState<'add' | 'off' | null>(null);
  const { uuid, name, options } = product;

  const close = () => {
    if (!switching) setOpen(null);
  };

  async function switchChoice(choice: ChoiceSwitch) {
    setSwitching(choice);
    try {
      setProduct(await adminApi.switchChoice(uuid, choice));
      toast.success(`${choice.name} is ${choice.isActive ? 'on' : 'off'} for all shops.`, { id: ToastId.PRODUCT });
    } catch (failure) {
      toast.error(failureMessage(failure), { id: ToastId.PRODUCT });
    } finally {
      setSwitching(null);
      setOpen(null);
    }
  }

  function tapChoice({ name: option, choices }: ProductOption, { name: choice, isActive }: ProductChoice) {
    const next = { option, name: choice, isActive: !isActive };
    const isLastOn = isActive && choices.filter((each) => each.isActive).length === 1;
    if (!isActive || isLastOn) return void switchChoice(next);
    setTurningOff(next);
    setOpen('off');
  }

  function openAdd(list: string) {
    setAdding(list);
    setOpen('add');
  }

  function showAdded(changed: AdminProduct, added: string) {
    setProduct(changed);
    setOpen(null);
    toast.success(`${added} added.`, { id: ToastId.PRODUCT });
  }

  return (
    <>
      <ProductImage product={product} onSaved={(imageUrl) => setProduct((shown) => ({ ...shown, imageUrl }))} />

      <div className="grid items-start gap-4 sm:grid-cols-[repeat(auto-fit,minmax(17rem,1fr))] lg:gap-5">
        {options.map((option) => (
          <ListCard key={option.name} title={option.name} hint={readOption(option.name).hint} addText={readOption(option.name).add} onAdd={() => openAdd(option.name)}>
            {option.choices.map((choice) => (
              <li key={choice.name}>
                <SwitchRow
                  label={choice.name}
                  isOn={choice.isActive}
                  isBusy={switching?.option === option.name && switching.name === choice.name}
                  disabled={!!switching}
                  onSwitch={() => tapChoice(option, choice)}
                />
              </li>
            ))}
          </ListCard>
        ))}
      </div>

      <Modal isOpen={open === 'off'} onClose={close} title={`Turn off ${turningOff?.name} for all shops?`} subtitle={`${name}, ${turningOff?.option}`}>
        {turningOff && <TurnOffQuestion uuid={uuid} choice={turningOff} isBusy={!!switching} onTurnOff={() => void switchChoice(turningOff)} onCancel={close} />}
      </Modal>

      <Modal isOpen={open === 'add'} onClose={close} title={adding ? readOption(adding).add : ''} subtitle={name}>
        {adding && (
          <AddForm
            label="Name"
            hint="All shops can set a price for it right away."
            placeholder={readOption(adding).example}
            maxLength={PRODUCT_LIMITS.choiceNameLength}
            schema={choiceNameSchema}
            onAdd={async (newName) => showAdded(await adminApi.addChoice(uuid, { option: adding, name: newName }), newName)}
            onCancel={close}
          />
        )}
      </Modal>
    </>
  );
}
