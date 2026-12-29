import { Check } from 'lucide-react';
import Link from 'next/link';
import { ShopCard } from '@/components/shared/shop-card';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS } from '@/constants/shop.constants';
import { UNFINISHED_STEPS } from '@/data/shops.data';
import { showHours } from '@/lib/shop-hours.utils';
import { countFinishedSteps, EMPTY_REGISTRATION, fromDraft } from '@/lib/shop-registration.utils';
import type { ShopDraft } from '@/types/shop.types';

export function ShopDraftCard({ draft, isOnlyShop }: { draft: ShopDraft; isOnlyShop: boolean }) {
  const finished = countFinishedSteps(draft);
  const form = { ...EMPTY_REGISTRATION, ...fromDraft(draft) };
  const savedText = [draft.name, `${draft.area}, ${draft.city}`, showHours(form)];
  const Heading = isOnlyShop ? 'h1' : 'h2';

  return (
    <section className={`overflow-hidden rounded-md border bg-card text-card-foreground ${isOnlyShop ? 'lg:grid lg:grid-cols-2' : 'max-w-115'}`}>
      <div className={isOnlyShop ? 'p-5 sm:p-8 lg:p-12' : 'p-5 sm:p-6'}>
        <Heading className="text-[26px] leading-tight font-semibold tracking-tight">Finish registering</Heading>
        <p className="mt-1.5 text-muted-foreground">
          {finished} of {REGISTER_STEPS.length} steps done. Continue where you stopped.
        </p>

        <ol className="mt-7">
          {REGISTER_STEPS.map(({ key, label }, index) => {
            const isDone = index < finished;
            const isNext = index === finished;
            return (
              <li
                key={key}
                className="relative flex gap-3.5 pb-5 not-last:before:absolute not-last:before:top-8 not-last:before:bottom-1 not-last:before:left-3.25 not-last:before:w-0.5 not-last:before:bg-border"
              >
                <span
                  aria-hidden="true"
                  className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold ${isDone ? 'bg-success text-success-foreground' : isNext ? 'bg-scene-accent text-scene-ink' : 'border border-input text-muted-foreground'}`}
                >
                  {isDone ? <Check className="size-4" /> : index + 1}
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className={isDone || isNext ? 'font-semibold' : 'font-medium text-muted-foreground'}>
                    {label}
                    {isDone && <span className="sr-only"> done</span>}
                  </p>
                  <p className="text-[15px] wrap-anywhere text-muted-foreground">{isDone ? savedText[index] : UNFINISHED_STEPS[key].text}</p>
                </div>
              </li>
            );
          })}
        </ol>

        <Link href={SHOP_PATHS.register} className={buttonStyle('primary', 'mt-3 w-full')}>
          {UNFINISHED_STEPS[REGISTER_STEPS[finished].key].action}
        </Link>
      </div>

      {isOnlyShop && (
        <div className="hidden flex-col items-center justify-center bg-scene-sky p-10 lg:flex">
          <p className="mb-5 text-xl font-semibold tracking-tight text-foreground">How customers will see you</p>
          <ShopCard shop={{ ...form, name: draft.name }} areHoursChosen={draft.opensAt !== null} />
        </div>
      )}
    </section>
  );
}
