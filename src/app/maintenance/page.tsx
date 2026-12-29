import type { Metadata } from 'next';
import Link from 'next/link';
import { buttonStyle } from '@/components/shared/button';
import { Logo } from '@/components/shared/logo';
import { appConfig } from '@/config/app.config';
import { LANDING_PATHS } from '@/constants/paths.constants';

export const metadata: Metadata = {
  title: `Maintenance | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default function MaintenancePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center">
      <Logo />
      <h1 className="text-xl font-semibold">We&apos;ll be back soon</h1>
      <p className="max-w-sm text-muted-foreground">{appConfig.name} is being updated. Your orders are safe. Please try again in a few minutes.</p>
      <Link href={LANDING_PATHS.home} className={buttonStyle()}>
        Try again
      </Link>
    </main>
  );
}
