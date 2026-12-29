import { Check } from 'lucide-react';
import Link from 'next/link';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS } from '@/constants/shop.constants';
import { countFinishedSteps } from '@/lib/shop-registration.utils';
import type { ShopDraft } from '@/types/shop.types';

export function ShopDraftCard({ draft, isOnlyShop }: { draft: ShopDraft; isOnlyShop: boolean }) {
  const finished = countFinishedSteps(draft);
  const Heading = isOnlyShop ? 'h1' : 'h2';

  return (
    <section className="w-full max-w-115 rounded-md border bg-card p-5 text-card-foreground">
      <Heading className="text-2xl leading-tight font-semibold tracking-tight">Finish registering</Heading>
      <p className="mt-1.5 wrap-anywhere text-muted-foreground">
        <span className="font-semibold text-foreground">{draft.name}</span> is saved. {finished} of {REGISTER_STEPS.length} steps done.
      </p>
      <ol className="mt-5 grid grid-cols-4 gap-1.5 text-sm">
        {REGISTER_STEPS.map(({ key, label }, index) => {
          const isDone = index < finished;
          return (
            <li key={key} className={isDone ? 'font-medium' : 'text-muted-foreground'}>
              <span aria-hidden="true" className={`mb-1.5 block h-1.5 rounded-full ${isDone ? 'bg-scene-accent' : 'bg-border'}`} />
              <span className="flex items-center gap-1">
                {label}
                {isDone && <Check aria-hidden="true" className="size-4 text-success max-[23rem]:hidden" />}
                {isDone && <span className="sr-only">done</span>}
              </span>
            </li>
          );
        })}
      </ol>
      <Link href={SHOP_PATHS.register} className={buttonStyle('primary', 'mt-6 w-full')}>
        Continue
      </Link>
    </section>
  );
}
