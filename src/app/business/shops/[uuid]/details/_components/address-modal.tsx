import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { LOCATION_STEP } from '@/constants/shop.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import { EMPTY_REGISTRATION, findErrors, fromAddress, toLocation } from '@/lib/shop-registration.utils';
import type { ShopAddress, ShopLocationBody, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
import { AddressFields } from '../../../../_components/address-fields';
import { ChangeSteps } from './change-steps';

interface AddressModalProps {
  isOpen: boolean;
  shopUuid: string;
  address: ShopAddress;
  onClose: () => void;
}

export function AddressModal({ isOpen, shopUuid, address, onClose }: AddressModalProps) {
  const { saving, save } = useSave(ToastId.SHOP_DETAILS);

  const close = () => {
    if (!saving) onClose();
  };

  const send = (newAddress: ShopLocationBody) =>
    void save(
      'address',
      () => shopsApi.askForAddress(shopUuid, newAddress),
      () => {
        onClose();
        return 'Sent. We will check the new address.';
      },
    );

  return (
    <Modal isOpen={isOpen} onClose={close} title="Change address" subtitle="Moved? Change the location too." staysOnOutsideTap>
      <AddressForm address={address} isSaving={!!saving} onCancel={close} onSend={send} />
    </Modal>
  );
}

interface AddressFormProps {
  address: ShopAddress;
  isSaving: boolean;
  onCancel: () => void;
  onSend: (address: ShopLocationBody) => void;
}

function AddressForm({ address, isSaving, onCancel, onSend }: AddressFormProps) {
  const [form, setForm] = useState<ShopRegistration>({ ...EMPTY_REGISTRATION, ...fromAddress(address) });
  const [errors, setErrors] = useState<ShopRegistrationErrors>({});

  function change(changes: Partial<ShopRegistration>) {
    setForm((current) => ({ ...current, ...changes }));
    setErrors({});
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    const found = await findErrors(LOCATION_STEP, form);
    const [firstField] = Object.keys(found);
    if (!firstField) return onSend(toLocation(form));
    setErrors(found);
    document.getElementById(firstField)?.focus();
  }

  return (
    <form noValidate onSubmit={(event) => void submit(event)} className="contents">
      <ModalBody>
        <div className="grid gap-4.5">
          <AddressFields form={form} errors={errors} onChange={change} />
          <ChangeSteps />
        </div>
      </ModalBody>
      <ModalFooter isBusy={isSaving} onCancel={onCancel}>
        <Button type="submit" isBusy={isSaving} busyText="Sending…">
          Send
        </Button>
      </ModalFooter>
    </form>
  );
}
