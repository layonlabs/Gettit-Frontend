import Link from 'next/link';
import { buttonStyle } from '@/components/ui/button';
import { AUTH_PATHS, LANDING_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { getVisitor } from '@/lib/auth-guard';
import { getHome, getHomeLabel } from '@/lib/route-access.utils';
import { Logo } from './logo';

export async function SiteHeader() {
  const user = await getVisitor();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
        <Link href={LANDING_PATHS.home} className="mr-auto flex rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
          <Logo />
        </Link>
        <Link href={SHOP_PATHS.home} prefetch={false} className="flex min-h-11 items-center rounded-md px-2 font-medium whitespace-nowrap hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring sm:px-3">
          For shops
        </Link>
        <Link href={user ? getHome(user) : AUTH_PATHS.login} className={buttonStyle('primary', 'h-11! px-4! whitespace-nowrap sm:px-5!')}>
          {user ? getHomeLabel(user) : 'Log in'}
        </Link>
      </div>
    </header>
  );
}
