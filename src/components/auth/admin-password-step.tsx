import { Mail } from 'lucide-react';
import Link from 'next/link';
import { PasswordField } from '@/components/shared/password-field';
import { TextField } from '@/components/shared/text-field';
import { Button } from '@/components/ui/button';
import { AUTH_PATHS } from '@/constants/paths.constants';

const OTHER_LOGIN = 'font-medium text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-ring';

export interface AdminPasswordErrors {
  email?: string;
  password?: string;
}

interface AdminPasswordStepProps {
  email: string;
  password: string;
  errors: AdminPasswordErrors;
  isBusy: boolean;
  isBlocked: boolean;
  onEmail: (email: string) => void;
  onPassword: (password: string) => void;
  onSubmit: () => void;
}

export function AdminPasswordStep({ email, password, errors, isBusy, isBlocked, onEmail, onPassword, onSubmit }: AdminPasswordStepProps) {
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <p className="text-sm font-medium text-muted-foreground">Step 1 of 2</p>
      <h1 className="mt-1 text-[26px] leading-tight font-semibold tracking-tight">Admin login</h1>
      <p className="mt-2 text-[15px] text-muted-foreground">Keep your phone near you. Next, we ask for the code from your authenticator app.</p>

      <div className="mt-7 grid grid-cols-1 gap-5">
        <TextField
          id="email"
          label="Email"
          type="email"
          icon={Mail}
          autoComplete="username"
          placeholder="e.g. asha@example.com"
          value={email}
          error={errors.email}
          onChange={(event) => onEmail(event.target.value)}
        />
        <PasswordField
          id="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          error={errors.password}
          onChange={(event) => onPassword(event.target.value)}
        />
      </div>

      <Button type="submit" isBusy={isBusy} busyText="Checking…" disabled={isBlocked} className="mt-6 w-full">
        Continue
      </Button>
      <p className="mt-6 text-sm text-muted-foreground">
        Not an admin? Go to{' '}
        <Link href={AUTH_PATHS.login} className={OTHER_LOGIN}>
          customer login
        </Link>{' '}
        or{' '}
        <Link href={AUTH_PATHS.shopLogin} className={OTHER_LOGIN}>
          shop login
        </Link>
        .
      </p>
    </form>
  );
}
