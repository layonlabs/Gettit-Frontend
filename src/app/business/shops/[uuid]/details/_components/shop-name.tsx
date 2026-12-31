'use client';

import { Pencil } from 'lucide-react';
import { useState } from 'react';
import { PencilButton } from '@/components/shared/pencil-button';
import { TextField } from '@/components/shared/text-field';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { ToastId } from '@/constants/app.constants';
import { REGISTER_ERRORS, SAME_NAME_ERROR, ShopStatus } from '@/constants/shop.constants';
import { useSave } from '@/hooks/use-save';
import { shopsApi } from '@/lib/api/shops.api';
import type { MyShop, ShopChange } from '@/types/shop.types';
import { ChangeNote } from './change-note';
import { ChangeSteps } from './change-steps';

interface ShopNameProps {
  shop: Pick<MyShop, 'uuid' | 'name'>;
  change?: ShopChange;
  canEdit: boolean;
  children: React.ReactNode;
}

export function ShopName({ shop: { uuid, name }, change, canEdit, children }: ShopNameProps) {
  const [isChanging, setIsChanging] = useState(false);
  const { saving, save } = useSave(ToastId.SHOP_DETAILS);
  const isRejected = change?.status === ShopStatus.REJECTED;

  const close = () => {
    if (!saving) setIsChanging(false);
  };

  const send = (newName: string) =>
    void save(
      'name',
      () => shopsApi.askForName(uuid, newName),
      () => {
        setIsChanging(false);
        return 'Sent. We will check the new name.';
      },
    );

  const note = change?.newName && (
    <ChangeNote
      shopUuid={uuid}
      change={change}
      field="name"
      now={{ value: name }}
      next={{ value: change.newName }}
      canEdit={canEdit}
      onTryAgain={() => setIsChanging(true)}
    />
  );

  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-center gap-x-3">
        <h1 className="min-w-0 text-[28px] leading-tight font-semibold tracking-tight wrap-anywhere lg:text-[34px]">{name}</h1>
        {canEdit && !change && <PencilButton label="Change shop name" icon={Pencil} onClick={() => setIsChanging(true)} />}
        {!isRejected && note}
      </div>
      {children}
      {isRejected && note}
      <Modal isOpen={isChanging} onClose={close} title="Change shop name" subtitle="Use the name on your shop board." staysOnOutsideTap>
        <NameForm name={name} firstName={(isRejected && change.newName) || name} isSaving={!!saving} onCancel={close} onSend={send} />
      </Modal>
    </div>
  );
}

interface NameFormProps {
  name: string;
  firstName: string;
  isSaving: boolean;
  onCancel: () => void;
  onSend: (name: string) => void;
}

function NameForm({ name, firstName, isSaving, onCancel, onSend }: NameFormProps) {
  const [newName, setNewName] = useState(firstName);
  const [error, setError] = useState('');

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const typed = newName.trim();
    if (typed && typed !== name) return onSend(typed);
    setError(typed ? SAME_NAME_ERROR : REGISTER_ERRORS.shopName);
    document.getElementById('shopName')?.focus();
  }

  return (
    <form noValidate onSubmit={submit} className="contents">
      <ModalBody>
        <div className="grid gap-5">
          <TextField
            id="shopName"
            label="New shop name"
            required
            maxLength={80}
            autoComplete="off"
            placeholder="e.g. Sri Balaji Xerox"
            value={newName}
            error={error}
            onChange={(event) => {
              setNewName(event.target.value);
              setError('');
            }}
          />
          <p className="text-[15px] text-muted-foreground">New board outside? Add a photo of it too, so we can approve faster.</p>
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
