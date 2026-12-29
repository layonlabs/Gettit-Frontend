import { Logo } from '@/components/shared/logo';
import { appConfig } from '@/config/app.config';
import { LANDING_PATHS } from '@/constants/paths.constants';
import { buildPageMetadata } from '@/lib/seo.utils';
import { BackendStatus } from './_components/backend-status';
import { LoginStatus } from './_components/login-status';

export const metadata = buildPageMetadata({ title: appConfig.name, description: appConfig.description, path: LANDING_PATHS.home });

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-2">
      <h1>
        <Logo />
      </h1>
      <BackendStatus />
      <LoginStatus />
    </main>
  );
}
