'use client';

import { CircleCheck } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { AccountMenu } from '@/components/shared/account-menu';
import { Logo } from '@/components/shared/logo';
import { ShopCard } from '@/components/shared/shop-card';
import { Button } from '@/components/ui/button';
import { REQUEST_FAILED_ERROR } from '@/constants/app.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { EMAIL_TAKEN_CODE, LOST_DRAFT_CODES, REGISTER_STEPS } from '@/constants/shop.constants';
import { REGISTER_STEP_TITLES } from '@/data/shops.data';
import { useShopDraft } from '@/hooks/use-shop-draft';
import { ApiClientError } from '@/lib/api/fetcher';
import { shopsApi } from '@/lib/api/shops.api';
import { toMobileDigits } from '@/lib/phone.utils';
import { countFinishedSteps, EMPTY_REGISTRATION, findErrors, fromDraft } from '@/lib/shop-registration.utils';
import type { LoggedInUser } from '@/types/auth.types';
import type { ShopDraft, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
import { HoursStep } from './hours-step';
import { LocationStep } from './location-step';
import { OwnerStep } from './owner-step';
import { ShopStep } from './shop-step';
import { StepBar } from './step-bar';

const REGISTER_TOAST_ID = 'register-shop';
const LAST_STEP = REGISTER_STEPS.length - 1;
const HOURS_STEP = REGISTER_STEPS.findIndex(({ key }) => key === 'hours');

interface RegisterFormProps {
  owner: LoggedInUser;
  draft: ShopDraft | null;
  hasOtherShops: boolean;
}

export function RegisterForm({ owner, draft, hasOtherShops }: RegisterFormProps) {
  const [form, setForm] = useState<ShopRegistration>({
    ...EMPTY_REGISTRATION,
    phone: toMobileDigits(owner.phone ?? ''),
    ownerName: owner.name ?? '',
    email: owner.email ?? '',
    ...(draft && fromDraft(draft)),
  });
  const { uuid, saveStep } = useShopDraft(draft, form);
  const [errors, setErrors] = useState<ShopRegistrationErrors>({});
  const [startStep] = useState(() => countFinishedSteps(draft));
  const [reached, setReached] = useState(startStep);
  const [isSaving, setIsSaving] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  const router = useRouter();

  const stepKey = useSearchParams().get('step');
  const urlStep = REGISTER_STEPS.findIndex(({ key }) => key === stepKey);
  const step = urlStep < 0 ? startStep : Math.min(reached, urlStep);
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

  function showErrors(found: ShopRegistrationErrors) {
    setErrors(found);
    const [firstField] = Object.keys(found);
    if (firstField) document.getElementById(firstField)?.focus();
  }

  async function saveSteps(count: number): Promise<string | undefined> {
    let savedUuid = uuid;
    for (let index = 0; index < count; index++) {
      const found = await findErrors(index, form);
      if (Object.keys(found).length) {
        if (index !== step) openStep(index);
        showErrors(found);
        return;
      }
      if (index < LAST_STEP) savedUuid = await saveStep(index, form, savedUuid);
    }
    return savedUuid;
  }

  async function goTo(next: number) {
    if (isSaving) return;
    if (next < step) return openStep(next);

    toast.dismiss(REGISTER_TOAST_ID);
    setIsSaving(true);
    try {
      const savedUuid = await saveSteps(next);
      if (savedUuid && next > LAST_STEP) {
        const { ownerName, email, hasAgreed } = form;
        await shopsApi.submit(savedUuid, { ownerName, email, hasAgreed });
        return router.replace(SHOP_PATHS.home);
      }
      if (savedUuid) openStep(next);
    } catch (failure) {
      showFailure(failure);
    }
    setIsSaving(false);
  }

  function showFailure(failure: unknown) {
    const { message, code = '' } = failure instanceof ApiClientError ? failure : { message: REQUEST_FAILED_ERROR };
    if (code === EMAIL_TAKEN_CODE) return showErrors({ email: message });
    toast.error(message, { id: REGISTER_TOAST_ID });
    if (LOST_DRAFT_CODES.includes(code)) router.replace(SHOP_PATHS.home);
  }

  const card = <ShopCard shop={{ ...form, name: form.shopName }} areHoursChosen={reached >= HOURS_STEP} />;
  const stepProps = { form, errors, onChange: change };

  return (
    <main className="min-h-dvh lg:grid lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col px-5 lg:px-10">
        <div className="flex items-center gap-2 py-4 lg:py-6">
          <Logo />
          <span className="text-muted-foreground">for shops</span>
          <div className="ml-auto">
            <AccountMenu user={owner} hasShop={hasOtherShops || !!uuid} />
          </div>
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
            {step === 0 && <ShopStep {...stepProps} />}
            {step === 1 && <LocationStep {...stepProps} />}
            {step === 2 && <HoursStep {...stepProps} />}
            {step === 3 && <OwnerStep {...stepProps} />}
          </div>

          {uuid && (
            <p className="flex items-start gap-2 pb-3 text-[15px] text-muted-foreground">
              <CircleCheck aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-success" />
              Finished steps are saved. You can continue later on any phone or computer.
            </p>
          )}

          <div className="sticky bottom-0 z-10 -mx-1 mt-auto flex lg:mt-0 gap-3 bg-background px-1 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))]">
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
