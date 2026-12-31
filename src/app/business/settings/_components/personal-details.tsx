'use client';

import { AccountFields } from '@/app/business/_components/account-fields';
import { LeaveModal } from '@/components/shared/leave-modal';
import { LockedField } from '@/components/shared/locked-field';
import { Button } from '@/components/ui/button';
import { ToastId } from '@/constants/app.constants';
import { useAccountDetails } from '@/hooks/use-account-details';
import { useLeaveGuard } from '@/hooks/use-leave-guard';
import { useSave } from '@/hooks/use-save';
import { accountApi } from '@/lib/api/account.api';
import { showMobile } from '@/lib/phone.utils';
import type { LoggedInUser } from '@/types/auth.types';
import { ProfilePhoto } from './profile-photo';

export function PersonalDetails({ user }: { user: LoggedInUser }) {
  const { details, errors, isChanged, change, check, reset } = useAccountDetails(user);
  const { saving, isRefreshing, save } = useSave(ToastId.SETTINGS);
  const isBusy = !!saving || isRefreshing;
  const guard = useLeaveGuard(isChanged && !isBusy);

  function submit() {
    const checked = isChanged && !isBusy ? check() : null;
    if (checked)
      void save(
        'details',
        () => accountApi.saveDetails(checked),
        () => 'Details saved.',
      );
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="max-w-3xl rounded-md border bg-card text-card-foreground"
    >
      <div className="flex items-center gap-4 p-4 sm:gap-5 sm:p-6">
        <ProfilePhoto name={user.name ?? ''} photoUrl={user.photoUrl} />
        <div className="min-w-0">
          <p className="text-xl leading-snug font-semibold wrap-anywhere">{user.name}</p>
          <p className="text-muted-foreground">Shop owner</p>
        </div>
      </div>

      <fieldset disabled={isBusy} className="grid gap-5 border-t p-4 sm:grid-cols-2 sm:gap-x-6 sm:p-6">
        <AccountFields details={details} errors={errors} change={change} />
        {user.phone && <LockedField label="Phone number" value={showMobile(user.phone)} reason="You log in with this number. To change it, contact us." />}
      </fieldset>

      {isChanged && (
        <div className="grid grid-cols-2 gap-3 border-t p-4 sm:flex sm:justify-end sm:px-6">
          <Button variant="outline" disabled={isBusy} onClick={reset}>
            Cancel
          </Button>
          <Button type="submit" isBusy={isBusy} busyText="Saving…">
            Save
          </Button>
        </div>
      )}

      <LeaveModal guard={guard} subtitle="Personal details" text="The changes you just typed will be lost." />
    </form>
  );
}
