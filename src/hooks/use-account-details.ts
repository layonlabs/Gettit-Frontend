import { useState } from 'react';
import type { AccountDetails, AccountDetailsErrors } from '@/types/account.types';
import type { LoggedInUser } from '@/types/auth.types';
import { accountDetailsSchema } from '@/validators/account.validators';

const toDetails = ({ name, email }: LoggedInUser): AccountDetails => ({ name: name ?? '', email: email ?? '' });

export function useAccountDetails(user: LoggedInUser) {
  const saved = toDetails(user);
  const [details, setDetails] = useState(saved);
  const [errors, setErrors] = useState<AccountDetailsErrors>({});
  const isChanged = details.name.trim() !== saved.name || details.email.trim().toLowerCase() !== saved.email;

  function change(field: keyof AccountDetails, value: string) {
    setDetails((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function check(): AccountDetails | null {
    const checked = accountDetailsSchema.safeParse(details);
    if (checked.success) return checked.data;
    const messageFor = (field: keyof AccountDetails) => checked.error.issues.find(({ path }) => path[0] === field)?.message;
    const found = { name: messageFor('name'), email: messageFor('email') };
    setErrors(found);
    document.getElementById(found.name ? 'name' : 'email')?.focus();
    return null;
  }

  function reset() {
    setDetails(saved);
    setErrors({});
  }

  return { details, errors, isChanged, change, check, reset };
}
