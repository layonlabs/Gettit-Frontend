import { Check } from 'lucide-react';
import { SetupState } from '@/constants/shop.constants';
import { SETUP_LOOKS, SHOP_SETUP } from '@/data/shops.data';
import type { MyShop } from '@/types/shop.types';

const PRICES_DONE = { state: SetupState.DONE, text: 'Done. You can change them anytime.' };

export function SetupList({ shop: { status, hasPrices } }: { shop: Pick<MyShop, 'status' | 'hasPrices'> }) {
  return (
    <ol aria-label="Before customers can order" className="grid gap-5 md:grid-cols-3">
      {SHOP_SETUP.map(({ title, states }, index) => {
        const { state, text } = states[status].state === SetupState.TO_DO && hasPrices ? PRICES_DONE : states[status];
        const { line, circle } = SETUP_LOOKS[state];
        return (
          <li key={title} className={`flex gap-3 border-t-3 pt-4 ${line}`}>
            <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold ${circle}`}>
              {state === SetupState.DONE ? <Check className="size-4" /> : index + 1}
            </span>
            <div>
              <h3 className="text-[17px] leading-7 font-semibold">{title}</h3>
              <p className="text-[15px] text-muted-foreground">{text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
