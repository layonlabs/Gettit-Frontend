import { SiteHeader } from '@/components/shared/site-header';
import { SiteFooter } from './_components/site-footer';

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
