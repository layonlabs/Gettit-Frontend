import Link from 'next/link';
import { CheckField } from '@/components/shared/check-field';
import { LEGAL_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS, RegisterStep } from '@/constants/shop.constants';
import { showMobile } from '@/lib/phone.utils';
import { showHours } from '@/lib/shop-hours.utils';
import type { RegisterStepProps } from '@/types/shop.types';

const LEGAL_LINK = 'underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring';

interface ConfirmStepProps extends RegisterStepProps {
  onEdit: (step: number) => void;
}

export function ConfirmStep({ form, errors, onChange, onEdit }: ConfirmStepProps) {
  const { shopName, phone, addressLine1, addressLine2, area, city, state, pincode } = form;
  const saved = {
    shop: [shopName, showMobile(phone)],
    location: [[addressLine1, addressLine2, area, city, `${state} ${pincode}`].filter((part) => part.trim()).join(', ')],
    hours: [showHours(form)],
  };

  return (
    <>
      <dl className="divide-y border-y">
        {REGISTER_STEPS.map(
          ({ key, label }, step) =>
            key !== RegisterStep.CONFIRM && (
              <div key={key} className="grid grid-cols-[1fr_auto] gap-x-3 py-3">
                <dt className="self-center text-sm text-muted-foreground">{label}</dt>
                <dd className="row-span-2">
                  <button
                    type="button"
                    aria-label={`Edit ${label.toLowerCase()}`}
                    onClick={() => onEdit(step)}
                    className="-mr-3 h-11 cursor-pointer rounded-md px-3 font-medium underline underline-offset-4 hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    Edit
                  </button>
                </dd>
                <dd className="font-medium wrap-anywhere tabular-nums">
                  {saved[key].map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            ),
        )}
      </dl>
      <CheckField id="hasAgreed" isChecked={form.hasAgreed} error={errors.hasAgreed} onChange={(hasAgreed) => onChange({ hasAgreed })}>
        My details are true, and I agree to the{' '}
        <Link href={LEGAL_PATHS.terms} prefetch={false} target="_blank" className={LEGAL_LINK}>
          Shop Terms
        </Link>{' '}
        and{' '}
        <Link href={LEGAL_PATHS.privacy} prefetch={false} target="_blank" className={LEGAL_LINK}>
          Privacy Policy
        </Link>
        .
      </CheckField>
    </>
  );
}
