import type { Metadata } from 'next';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { requireRole } from '@/lib/auth-guard';
import { showMobile } from '@/lib/phone.utils';

export const metadata: Metadata = {
  title: `Your account | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function AccountPage() {
  const user = await requireRole(UserRole.CUSTOMER);
  const details = [
    { label: 'Name', value: user.name },
    { label: 'Mobile number', value: user.phone && showMobile(user.phone) },
    { label: 'Email', value: user.email },
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-semibold tracking-tight">Your account</h1>
      <dl className="mt-6 divide-y rounded-md border bg-card">
        {details.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-5 py-4">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className={value ? 'font-medium wrap-anywhere tabular-nums' : 'text-muted-foreground'}>{value || 'Not added yet'}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
