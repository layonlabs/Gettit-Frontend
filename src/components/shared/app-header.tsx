import Link from 'next/link';
import { UserRole } from '@/constants/auth.constants';
import { getVisitor } from '@/lib/auth-guard';
import { getHome } from '@/lib/route-access.utils';
import { AccountMenu } from './account-menu';
import { Logo } from './logo';

export async function AppHeader() {
  const user = await getVisitor();

  return (
    <header className="sticky top-0 z-20 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-2 px-5">
        <Link href={getHome(user)} aria-label="Gettit home" className="flex rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-ring">
          <Logo />
        </Link>
        {user?.role === UserRole.SHOP && <span className="text-muted-foreground">for shops</span>}
        <div className="ml-auto">{user && <AccountMenu user={user} />}</div>
      </div>
    </header>
  );
}
