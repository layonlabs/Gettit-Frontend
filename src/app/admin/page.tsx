import type { Metadata } from 'next';
import { Store } from 'lucide-react';
import { AppHeader } from '@/components/shared/app-header';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { requireRole } from '@/lib/auth-guard';

export const metadata: Metadata = {
  title: `Admin | ${appConfig.name}`,
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const { name } = await requireRole(UserRole.ADMIN);

  return (
    <div className="flex min-h-dvh flex-col bg-canvas">
      <AppHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 lg:py-12">
        <h1 className="text-3xl font-semibold tracking-tight wrap-anywhere">Hello, {name}</h1>
        <section className="mt-6 flex items-center gap-4 rounded-md bg-card p-5 text-card-foreground shadow-sm">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-muted">
            <Store aria-hidden="true" className="size-5.5 text-muted-foreground" />
          </span>
          <div>
            <h2 className="font-semibold">Shops to approve</h2>
            <p className="text-muted-foreground">We&apos;re building this next. New shops will be listed here.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
