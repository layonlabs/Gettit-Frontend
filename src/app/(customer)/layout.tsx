import { AppHeader } from '@/components/shared/app-header';

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <AppHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8 lg:py-12">{children}</main>
    </div>
  );
}
