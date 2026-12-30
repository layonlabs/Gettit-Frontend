import { useState } from 'react';
import toast from 'react-hot-toast';
import type { ZodType } from 'zod';
import { TextField } from '@/components/shared/text-field';
import { Button } from '@/components/ui/button';
import { ModalBody, ModalFooter } from '@/components/ui/modal';
import { FIELD_ERROR_STATUSES } from '@/constants/app.constants';
import { ApiClientError } from '@/lib/api/fetcher';
import { failureMessage } from '@/lib/common.utils';

const FIELD_ID = 'new-choice';

interface AddFormProps<T> extends Pick<React.ComponentProps<'input'>, 'placeholder' | 'maxLength' | 'inputMode'> {
  hint?: string;
  label: string;
  schema: ZodType<T, string>;
  onAdd: (value: T) => Promise<void>;
  onCancel: () => void;
}

export function AddForm<T>({ label, hint, schema, onAdd, onCancel, ...input }: AddFormProps<T>) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const [isBusy, setIsBusy] = useState(false);

  async function submit(event: React.SubmitEvent) {
    event.preventDefault();
    if (isBusy) return;
    const result = schema.safeParse(text);
    if (!result.success) return setError(result.error.issues[0].message);

    setIsBusy(true);
    try {
      await onAdd(result.data);
    } catch (failure) {
      if (failure instanceof ApiClientError && FIELD_ERROR_STATUSES.includes(failure.status)) setError(failure.message);
      else toast.error(failureMessage(failure), { id: FIELD_ID });
      setIsBusy(false);
    }
  }

  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <ModalBody>
        <TextField
          id={FIELD_ID}
          label={label}
          hint={hint}
          autoComplete="off"
          autoFocus
          value={text}
          error={error}
          onChange={(event) => {
            setText(event.target.value);
            setError('');
          }}
          {...input}
        />
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" className="bg-card" disabled={isBusy} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isBusy={isBusy} busyText="Adding…">
          Add
        </Button>
      </ModalFooter>
    </form>
  );
}
