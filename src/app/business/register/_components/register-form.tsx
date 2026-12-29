'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Logo } from '@/components/shared/logo';
import { ShopCard } from '@/components/shared/shop-card';
import { Button } from '@/components/ui/button';
import { CONFLICT_STATUS, REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS } from '@/constants/shop.constants';
import { REGISTER_STEP_TITLES } from '@/data/shops.data';
import { ApiClientError } from '@/lib/api/fetcher';
import { shopsApi } from '@/lib/api/shops.api';
import { EMPTY_REGISTRATION, findErrors, toNewShop } from '@/lib/shop-registration.utils';
import type { ShopPhoto, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
import { HoursStep } from './hours-step';
import { LocationStep } from './location-step';
import { OwnerStep } from './owner-step';
import { ShopStep } from './shop-step';
import { StepBar } from './step-bar';

const REGISTER_TOAST_ID = 'register-shop';
const LAST_STEP = REGISTER_STEPS.length - 1;

interface RegisterFormProps extends Pick<ShopRegistration, 'phone' | 'ownerName' | 'email'> {
  accountMenu: React.ReactNode;
}

export function RegisterForm({ accountMenu, ...owner }: RegisterFormProps) {
  const [form, setForm] = useState<ShopRegistration>({ ...EMPTY_REGISTRATION, ...owner });
  const [photos, setPhotos] = useState<ShopPhoto[]>([]);
  const [errors, setErrors] = useState<ShopRegistrationErrors>({});
  const [reached, setReached] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const router = useRouter();

  const stepKey = useSearchParams().get('step');
  const step = Math.min(reached, Math.max(0, REGISTER_STEPS.findIndex(({ key }) => key === stepKey)));
  const shownStep = useRef(step);

  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [step]);

  function change(changes: Partial<ShopRegistration>) {
    setForm((current) => ({ ...current, ...changes }));
    setErrors((current) => Object.fromEntries(Object.entries(current).filter(([field]) => !(field in changes))));
  }

  function openStep(next: number) {
    setErrors({});
    setReached((current) => Math.max(current, next));
    window.history.pushState(null, '', `?step=${REGISTER_STEPS[next].key}`);
  }

  async function goTo(next: number) {
    if (next > step) {
      const found = await findErrors(step, form);
      setErrors(found);
      const [firstField] = Object.keys(found);
      if (firstField) return document.getElementById(firstField)?.focus();
    }
    if (next <= LAST_STEP) return openStep(next);
    await register();
  }

  async function register() {
    if (isSaving || !form.location) return;
    toast.dismiss(REGISTER_TOAST_ID);
    setIsSaving(true);
    try {
      await shopsApi.register(toNewShop(form, form.location));
      router.replace(SHOP_PATHS.home);
    } catch (failure) {
      setIsSaving(false);
      const isEmailTaken = failure instanceof ApiClientError && failure.status === CONFLICT_STATUS;
      if (isEmailTaken) return setErrors({ email: failure.message });
      toast.error(failure instanceof ApiClientError ? failure.message : REQUEST_FAILED_ERROR, { id: REGISTER_TOAST_ID });
    }
  }

  const card = <ShopCard shop={{ ...form, name: form.shopName }} photos={photos} />;
  const stepProps = { form, errors, onChange: change };

  return (
    <main className="min-h-dvh lg:grid lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col px-5 lg:px-10">
        <div className="flex items-center gap-2 py-4 lg:py-6">
          <Logo />
          <span className="text-muted-foreground">for shops</span>
          <div className="ml-auto">{accountMenu}</div>
        </div>

        <form
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            void goTo(step + 1);
          }}
          className="mx-auto flex w-full max-w-115 flex-1 flex-col lg:pt-4"
        >
          <StepBar step={step} reached={reached} onSelect={goTo} />
          <h1 ref={heading} tabIndex={-1} className="mt-6 text-[26px] leading-tight font-semibold tracking-tight text-balance outline-none lg:text-3xl">
            {REGISTER_STEP_TITLES[step].title}
          </h1>
          <p className="mt-1.5 mb-6 text-muted-foreground">{REGISTER_STEP_TITLES[step].text}</p>

          <div className="flex flex-col gap-4.5 pb-6">
            {step === 0 && <ShopStep {...stepProps} photos={photos} onPhotosChange={setPhotos} />}
            {step === 1 && <LocationStep {...stepProps} />}
            {step === 2 && <HoursStep {...stepProps} />}
            {step === 3 && <OwnerStep {...stepProps} />}
          </div>

          <div className="sticky bottom-0 z-10 -mx-1 mt-auto flex gap-3 bg-background px-1 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))]">
            {step > 0 && (
              <Button variant="outline" disabled={isSaving} onClick={() => openStep(step - 1)}>
                Back
              </Button>
            )}
            <Button type="submit" isBusy={isSaving} busyText="Saving…" className="flex-1">
              {step === LAST_STEP ? 'Register shop' : 'Continue'}
            </Button>
          </div>
        </form>
      </div>

      <aside className="sticky top-0 hidden h-dvh flex-col items-center justify-center bg-scene-sky px-8 lg:flex">
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">How customers will see you</h2>
        {card}
      </aside>
    </main>
  );
}
