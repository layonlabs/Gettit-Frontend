import { MapPin } from 'lucide-react';
import Link from 'next/link';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { buttonStyle } from '@/components/ui/button';
import { AUTH_PATHS, SHOP_PATHS } from '@/constants/paths.constants';
import { getHome, getHomeLabel } from '@/lib/route-access.utils';
import type { LoggedInUser } from '@/types/auth.types';

export function HeroSection({ user }: { user: LoggedInUser | null }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
      <div>
        <p className="inline-flex items-center gap-1.5 rounded-full bg-scene-sky px-3 py-1 text-sm font-medium">
          <MapPin aria-hidden="true" className="size-4" />
          Opening soon in Chennai
        </p>
        <h1 className="mt-5 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">Get it printed and bound nearby</h1>
        <p className="mt-5 max-w-lg text-lg text-pretty text-muted-foreground">
          Upload your notes, project report or thesis as a PDF. A print shop near you prints and binds it, and you collect it the same day.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={user ? getHome(user) : AUTH_PATHS.login} className={buttonStyle()}>
            {user ? getHomeLabel(user) : 'Get started'}
          </Link>
          {!user && (
            <Link href={SHOP_PATHS.home} prefetch={false} className={buttonStyle('outline')}>
              I have a print shop
            </Link>
          )}
        </div>
      </div>
      <div className="overflow-hidden rounded-xl bg-scene-sky pt-6">
        <PrintShopScene className="block aspect-4/3 w-full" />
      </div>
    </section>
  );
}
