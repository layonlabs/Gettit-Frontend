'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { FixNote } from '@/app/business/_components/fix-note';
import { HoursFields } from '@/app/business/_components/hours-fields';
import { ShopFormLayout } from '@/app/business/_components/shop-form-layout';
import { ShopCard } from '@/components/shared/shop-card';
import { Button } from '@/components/ui/button';
import { REQUEST_FAILED_ERROR, ToastId } from '@/constants/app.constants';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { LEAVE_FORM_CODES, REGISTER_STEPS, RegisterStep } from '@/constants/shop.constants';
import { ADDRESS_TITLE, FIX_TITLE, REGISTER_STEP_TITLES } from '@/data/shops.data';
import { useShopDraft } from '@/hooks/use-shop-draft';
import { ApiClientError } from '@/lib/api/fetcher';
import { shopsApi } from '@/lib/api/shops.api';
import { toMobileDigits } from '@/lib/phone.utils';
import { countFinishedSteps, EMPTY_REGISTRATION, findErrors, fromDraft } from '@/lib/shop-registration.utils';
import type { LoggedInUser } from '@/types/auth.types';
import type { ShopDraft, ShopRegistration, ShopRegistrationErrors } from '@/types/shop.types';
import { ConfirmStep } from './confirm-step';
import { LocationStep } from './location-step';
import { ShopStep } from './shop-step';
import { StepBar } from './step-bar';

const LAST_STEP = REGISTER_STEPS.length - 1;
const LOCATION_STEP = REGISTER_STEPS.findIndex(({ key }) => key === RegisterStep.LOCATION);
const HOURS_STEP = REGISTER_STEPS.findIndex(({ key }) => key === RegisterStep.HOURS);

interface RegisterFormProps {
  owner: LoggedInUser;
  draft: ShopDraft | null;
  hasOtherShops: boolean;
  fixReason?: string | null;
}

export function RegisterForm({ owner, draft, hasOtherShops, fixReason }: RegisterFormProps) {
  const [form, setForm] = useState<ShopRegistration>({
    ...EMPTY_REGISTRATION,
    phone: toMobileDigits(owner.phone ?? ''),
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
  const isLast = step === LAST_STEP;
  const isEditing = !isLast && reached === LAST_STEP;
  const isFixing = !!fixReason;
  const donePath = isFixing ? `${SHOP_PATHS.shops}/${uuid}` : SHOP_PATHS.home;
  const { title, text } = findTitle();
  const shownTitle = useRef(title);

  useEffect(() => {
    if (shownTitle.current === title) return;
    shownTitle.current = title;
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [title]);

  function findTitle() {
    if (step === LOCATION_STEP && form.location) return ADDRESS_TITLE;
    return isFixing && isLast ? FIX_TITLE : REGISTER_STEP_TITLES[step];
  }

  function goBack() {
    if (!isFixing) return openStep(step - 1);
    if (isLast) return router.push(donePath);
    openStep(LAST_STEP);
  }

  function change(changes: Partial<ShopRegistration>) {
    setForm((current) => ({ ...current, hasAgreed: false, ...changes }));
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

    toast.dismiss(ToastId.REGISTER);
    setIsSaving(true);
    try {
      const savedUuid = await saveSteps(next);
      if (savedUuid && next > LAST_STEP) {
        await shopsApi.submit(savedUuid);
        return router.replace(donePath);
      }
      if (savedUuid) openStep(next);
    } catch (failure) {
      showFailure(failure);
    }
    setIsSaving(false);
  }

  function showFailure(failure: unknown) {
    const { message, code = '' } = failure instanceof ApiClientError ? failure : { message: REQUEST_FAILED_ERROR };
    toast.error(message, { id: ToastId.REGISTER });
    if (LEAVE_FORM_CODES.includes(code)) router.replace(donePath);
  }

  const preview = (
    <>
      <h2 className="mb-6 text-2xl font-semibold tracking-tight">How customers will see you</h2>
      <ShopCard shop={{ ...form, name: form.shopName }} areHoursChosen={reached >= HOURS_STEP} />
    </>
  );
  const sendText = isFixing ? { label: 'Send again', busy: 'Sending…' } : { label: 'Register shop', busy: 'Registering…' };
  const stepProps = { form, errors, onChange: change };

  return (
    <ShopFormLayout user={owner} hasShop={hasOtherShops || !!uuid} aside={preview}>
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          void goTo(isEditing ? LAST_STEP : step + 1);
        }}
        className="mx-auto flex w-full max-w-115 flex-1 flex-col lg:pt-4"
      >
        <StepBar step={step} reached={reached} onSelect={goTo} />
        <h1 ref={heading} tabIndex={-1} className="mt-6 text-[26px] leading-tight font-semibold tracking-tight text-balance outline-none lg:text-3xl">
          {title}
        </h1>
        <p className="mt-1.5 mb-6 text-muted-foreground">{text}</p>
        {fixReason && <FixNote reason={fixReason} className="mb-6" />}

        <div className="flex flex-col gap-4.5 pb-6">
          {step === 0 && <ShopStep {...stepProps} />}
          {step === LOCATION_STEP && <LocationStep {...stepProps} />}
          {step === HOURS_STEP && <HoursFields hours={form} onChange={stepProps.onChange} />}
          {step === LAST_STEP && <ConfirmStep {...stepProps} onEdit={openStep} />}
        </div>

        <div className="sticky bottom-0 z-10 -mx-1 mt-auto grid auto-cols-fr grid-flow-col gap-3 lg:mt-0 bg-background px-1 pt-3.5 pb-[max(1.125rem,env(safe-area-inset-bottom))]">
          {(step > 0 || isFixing) && (
            <Button variant="outline" disabled={isSaving} onClick={goBack}>
              Back
            </Button>
          )}
          <Button type="submit" isBusy={isSaving} busyText={isLast ? sendText.busy : 'Saving…'}>
            {isLast ? sendText.label : isEditing ? 'Save changes' : 'Continue'}
          </Button>
        </div>
      </form>
    </ShopFormLayout>
  );
}
