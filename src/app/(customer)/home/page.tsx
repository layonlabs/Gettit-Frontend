import type { Metadata } from 'next';
import { ReceiptText } from 'lucide-react';
import { PrintShopScene } from '@/components/shared/print-shop-scene';
import { appConfig } from '@/config/app.config';
import { UserRole } from '@/constants/auth.constants';
import { requireRole } from '@/lib/auth-guard';
import { buildPrivateMetadata } from '@/lib/seo.utils';

export const metadata: Metadata = buildPrivateMetadata('Home');

export default async function CustomerHomePage() {
  const user = await requireRole(UserRole.CUSTOMER);

  return (
    <>
      <h1 className="text-3xl font-semibold tracking-tight wrap-anywhere">{user.name ? `Hi, ${user.name}` : `Welcome to ${appConfig.name}`}</h1>

      <section aria-labelledby="ordering" className="mt-6 grid overflow-hidden rounded-xl bg-scene-sky md:grid-cols-2">
        <div className="self-center p-7 sm:p-10">
          <h2 id="ordering" className="text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-3xl">
            Ordering opens soon in Chennai
          </h2>
          <p className="mt-3 max-w-md text-lg text-pretty">We&apos;re adding print shops now. When one opens near you, you&apos;ll upload your PDF right here.</p>
        </div>
        <PrintShopScene className="block aspect-4/3 w-full self-end" />
      </section>

      <section aria-labelledby="orders" className="mt-10">
        <h2 id="orders" className="text-xl font-semibold tracking-tight">
          Your orders
        </h2>
        <div className="mt-4 flex items-center gap-4 rounded-md border bg-card p-5">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-muted">
            <ReceiptText aria-hidden="true" className="size-5.5 text-muted-foreground" />
          </span>
          <div>
            <p className="font-semibold">No orders yet</p>
            <p className="text-muted-foreground">Everything you print will be listed here.</p>
          </div>
        </div>
      </section>
    </>
  );
}
