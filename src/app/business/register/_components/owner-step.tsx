import Link from 'next/link';
import { CheckField } from '@/components/shared/check-field';
import { TextField } from '@/components/shared/text-field';
import { LEGAL_PATHS } from '@/constants/paths.constants';
import type { RegisterStepProps } from '@/types/shop.types';

const LEGAL_LINK = 'underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-ring';

export function OwnerStep({ form, errors, onChange }: RegisterStepProps) {
  return (
    <>
      <TextField
        id="ownerName"
        label="Your name"
        required
        maxLength={60}
        autoComplete="name"
        placeholder="e.g. Kumar Selvam"
        value={form.ownerName}
        error={errors.ownerName}
        onChange={(event) => onChange({ ownerName: event.target.value })}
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
        value={form.email}
        error={errors.email}
        onChange={(event) => onChange({ email: event.target.value })}
      />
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
