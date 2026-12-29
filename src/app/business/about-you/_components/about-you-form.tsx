'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { ShopFormLayout } from '@/app/business/_components/shop-form-layout';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { TextField } from '@/components/shared/text-field';
import { Button } from '@/components/ui/button';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { accountApi } from '@/lib/api/account.api';
import { ApiClientError } from '@/lib/api/fetcher';
import type { AccountDetails, AccountDetailsErrors } from '@/types/account.types';
import type { LoggedInUser } from '@/types/auth.types';
import { accountDetailsSchema } from '@/validators/account.validators';

const SAVE_TOAST_ID = 'about-you';

export function AboutYouForm({ user }: { user: LoggedInUser }) {
  const router = useRouter();
  const [details, setDetails] = useState<AccountDetails>({ name: user.name ?? '', email: user.email ?? '' });
  const [errors, setErrors] = useState<AccountDetailsErrors>({});
  const [isSaving, setIsSaving] = useState(false);

  function change(field: keyof AccountDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function showErrors(found: AccountDetailsErrors) {
    setErrors(found);
    document.getElementById(found.name ? 'name' : 'email')?.focus();
  }

  async function save() {
    if (isSaving) return;
    toast.dismiss(SAVE_TOAST_ID);
    const checked = accountDetailsSchema.safeParse(details);
    if (!checked.success) {
      const messageFor = (field: keyof AccountDetails) => checked.error.issues.find(({ path }) => path[0] === field)?.message;
      return showErrors({ name: messageFor('name'), email: messageFor('email') });
    }

    setIsSaving(true);
    try {
      await accountApi.saveDetails(checked.data);
      router.replace(SHOP_PATHS.home);
    } catch (failure) {
      toast.error(failure instanceof ApiClientError ? failure.message : REQUEST_FAILED_ERROR, { id: SAVE_TOAST_ID });
      setIsSaving(false);
    }
  }

  return (
    <ShopFormLayout user={user} hasShop={false} aside={<PrintShopScene className="absolute inset-x-0 bottom-0 w-full" />}>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void save();
        }}
        className="mx-auto flex w-full max-w-115 flex-1 flex-col pt-4 lg:justify-center lg:pt-0 lg:pb-24"
      >
        <h1 className="text-[26px] leading-tight font-semibold tracking-tight text-balance lg:text-3xl">First, about you</h1>
        <p className="mt-1.5 mb-6 text-muted-foreground">We ask this only once. Customers don&apos;t see your email.</p>

        <div className="flex flex-col gap-4.5 pb-6">
          <TextField
            id="name"
            label="Your name"
            required
            maxLength={60}
            autoComplete="name"
            placeholder="e.g. Kumar Selvam"
            value={details.name}
            error={errors.name}
            onChange={(event) => change('name', event.target.value)}
          />
          <TextField
            id="email"
            label="Email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            placeholder="e.g. kumar@example.com"
            hint="For payments and important notices."
            value={details.email}
            error={errors.email}
            onChange={(event) => change('email', event.target.value)}
          />
        </div>

        <div className="sticky bottom-0 z-10 -mx-1 mt-auto grid bg-background px-1 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))] lg:mt-0">
          <Button type="submit" isBusy={isSaving} busyText="Saving…">
            Continue
          </Button>
        </div>
      </form>
    </ShopFormLayout>
  );
}
