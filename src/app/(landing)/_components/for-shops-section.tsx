import Link from 'next/link';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';

export function ForShopsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
      <div className="flex flex-col items-start gap-6 rounded-xl bg-scene-sky p-7 sm:p-10 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-balance">Have a print shop?</h2>
          <p className="mt-2 max-w-xl text-lg text-pretty">Get orders from people near you. You set your own prices and opening hours.</p>
        </div>
        <Link href={SHOP_PATHS.home} prefetch={false} className={buttonStyle('primary', 'shrink-0')}>
          Register your shop
        </Link>
      </div>
    </section>
  );
}
