import Link from 'next/link';
import { ShopCard } from '@/components/shared/shop-card';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS } from '@/constants/shop.constants';
import { UNFINISHED_STEPS } from '@/data/shops.data';
import { showHours } from '@/lib/shop-hours.utils';
import { countFinishedSteps, EMPTY_REGISTRATION, fromDraft } from '@/lib/shop-registration.utils';
import type { ShopDraft } from '@/types/shop.types';
import { ProgressSteps } from './progress-steps';

export function ShopDraftCard({ draft }: { draft: ShopDraft }) {
  const finished = countFinishedSteps(draft);
  const form = { ...EMPTY_REGISTRATION, ...fromDraft(draft) };
  const savedText = [draft.name, `${draft.area}, ${draft.city}`, showHours(form)];

  return (
    <section className="mx-auto max-w-5xl overflow-hidden rounded-md border bg-card text-card-foreground lg:grid lg:grid-cols-2">
      <div className="p-5 sm:p-8 lg:p-12">
        <h1 className="text-[26px] leading-tight font-semibold tracking-tight">Finish registering</h1>
        <p className="mt-1.5 mb-7 text-muted-foreground">
          {finished} of {REGISTER_STEPS.length} steps done. Continue where you stopped.
        </p>
        <ProgressSteps
          steps={REGISTER_STEPS.map(({ key, label }, index) => ({ title: label, text: index < finished ? savedText[index] : UNFINISHED_STEPS[key].text }))}
          current={finished}
        />
        <Link href={SHOP_PATHS.register} className={buttonStyle('primary', 'mt-8 w-full')}>
          {UNFINISHED_STEPS[REGISTER_STEPS[finished].key].action}
        </Link>
      </div>

      <div className="hidden flex-col items-center justify-center bg-scene-sky p-10 lg:flex">
        <p className="mb-5 text-xl font-semibold tracking-tight text-foreground">How customers will see you</p>
        <ShopCard shop={{ ...form, name: draft.name }} areHoursChosen={draft.opensAt !== null} />
      </div>
    </section>
  );
}
