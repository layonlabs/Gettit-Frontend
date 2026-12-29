import Link from 'next/link';
import { Logo } from '@/components/shared/logo';
import { appConfig } from '@/config/app.config';
import { AUTH_PATHS, SHOP_PATHS } from '@/constants/paths.constants';

const LINK = 'flex min-h-11 items-center underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-ring';

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2 px-5 py-8">
        <div className="mr-auto max-sm:w-full">
          <Logo />
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">{appConfig.description}</p>
        </div>
        <Link href={AUTH_PATHS.login} className={LINK}>
          Customer login
        </Link>
        <Link href={SHOP_PATHS.home} prefetch={false} className={LINK}>
          Shop login
        </Link>
      </div>
    </footer>
  );
}
