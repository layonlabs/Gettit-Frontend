import { TextField } from '@/components/shared/text-field';
import type { useAccountDetails } from '@/hooks/use-account-details';

interface AccountFieldsProps extends Pick<ReturnType<typeof useAccountDetails>, 'details' | 'errors' | 'change'> {
  emailHint?: string;
}

export function AccountFields({ details, errors, change, emailHint }: AccountFieldsProps) {
  return (
    <>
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
        hint={emailHint}
        value={details.email}
        error={errors.email}
        onChange={(event) => change('email', event.target.value)}
      />
    </>
  );
}
