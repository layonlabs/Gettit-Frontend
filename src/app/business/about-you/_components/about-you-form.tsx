'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { AccountFields } from '@/app/business/_components/account-fields';
import { ShopFormLayout } from '@/app/business/_components/shop-form-layout';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { Button } from '@/components/ui/button';
import { REQUEST_FAILED_ERROR, ToastId } from '@/constants/app.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { useAccountDetails } from '@/hooks/use-account-details';
import { accountApi } from '@/lib/api/account.api';
import { ApiClientError } from '@/lib/api/fetcher';
import type { LoggedInUser } from '@/types/auth.types';

export function AboutYouForm({ user }: { user: LoggedInUser }) {
  const router = useRouter();
  const { details, errors, change, check } = useAccountDetails(user);
  const [isSaving, setIsSaving] = useState(false);

  async function save() {
    if (isSaving) return;
    toast.dismiss(ToastId.ABOUT_YOU);
    const checked = check();
    if (!checked) return;

    setIsSaving(true);
    try {
      await accountApi.saveDetails(checked);
      router.replace(SHOP_PATHS.home);
    } catch (failure) {
      toast.error(failure instanceof ApiClientError ? failure.message : REQUEST_FAILED_ERROR, { id: ToastId.ABOUT_YOU });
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
          <AccountFields details={details} errors={errors} change={change} emailHint="For payments and important notices." />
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
