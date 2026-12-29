import { useState } from 'react';
import { TextAreaField } from '@/components/shared/text-area-field';
import { Button } from '@/components/ui/button';
import { ModalBody, ModalFooter } from '@/components/ui/modal';
import { REASON_MAX_LENGTH } from '@/constants/shop.constants';
import { QUICK_REASONS } from '@/data/admin-shops.data';
import { reasonSchema } from '@/validators/admin-shop.validators';

interface RejectFormProps {
  isBusy: boolean;
  onReject: (reason: string) => void;
  onCancel: () => void;
}

export function RejectForm({ isBusy, onReject, onCancel }: RejectFormProps) {
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  function change(value: string) {
    setReason(value);
    setError('');
  }

  function submit(event: React.SubmitEvent) {
    event.preventDefault();
    const result = reasonSchema.safeParse(reason);
    if (result.success) onReject(result.data);
    else setError(result.error.issues[0].message);
  }

  return (
    <form noValidate onSubmit={submit} className="flex min-h-0 flex-col">
      <ModalBody>
      <p id="quick-reasons" className="mb-2 font-medium">Pick a common reason, or write your own</p>
      <div role="group" aria-labelledby="quick-reasons" className="flex flex-wrap gap-2">
        {QUICK_REASONS.map((quick) => (
          <button
            key={quick.label}
            type="button"
            aria-pressed={reason === quick.reason}
            onClick={() => change(quick.reason)}
            className="min-h-10 cursor-pointer rounded-full border border-input px-3.5 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {quick.label}
          </button>
        ))}
      </div>
      <div className="mt-5">
        <TextAreaField
          id="reason"
          label="What should the shop owner fix?"
          required
          maxLength={REASON_MAX_LENGTH}
          placeholder="e.g. Please add your shop number to the address."
          hint="The shop owner will see this message."
          value={reason}
          error={error}
          onChange={(event) => change(event.target.value)}
        />
      </div>
      </ModalBody>
      <ModalFooter>
        <Button variant="outline" className="bg-card" disabled={isBusy} onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="danger" isBusy={isBusy} busyText="Rejecting…">
          Reject
        </Button>
      </ModalFooter>
    </form>
  );
}
