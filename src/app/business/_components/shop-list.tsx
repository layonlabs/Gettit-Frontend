import { Plus } from 'lucide-react';
import Link from 'next/link';
import { FloatingAddLink } from '@/components/shared/floating-add-link';
import { buttonStyle } from '@/components/ui/button';
import { SHOP_PATHS } from '@/constants/paths.constants';
import { REGISTER_STEPS, ShopStatus } from '@/constants/shop.constants';
import { SHOP_LIST_ORDER, SHOP_STATUS_TEXT, UNFINISHED_STEPS } from '@/data/shops.data';
import { countFinishedSteps } from '@/lib/shop-registration.utils';
import type { MyShops } from '@/types/shop.types';
import { ShopTile } from './shop-tile';

export function ShopList({ shops, draft, ownerName }: MyShops & { ownerName: string }) {
  const sorted = shops.toSorted((a, b) => SHOP_LIST_ORDER.indexOf(a.status) - SHOP_LIST_ORDER.indexOf(b.status));
  const waiting = shops.filter(({ status }) => status === ShopStatus.REJECTED).length + (draft ? 1 : 0);
  const finished = countFinishedSteps(draft);

  return (
    <div className={draft ? '' : 'pb-16 lg:pb-0'}>
      <div className="flex items-center gap-4">
        <div className="mr-auto">
          <h1 className="text-2xl font-semibold wrap-anywhere tracking-tight">Hello, {ownerName}</h1>
          <p className="text-muted-foreground">{waiting === 0 ? 'Here are your shops.' : waiting === 1 ? '1 shop needs you.' : `${waiting} shops need you.`}</p>
        </div>
        {!draft && (
          <Link href={SHOP_PATHS.register} className={buttonStyle('primary', 'h-11! gap-1.5 px-4! max-lg:hidden')}>
            <Plus aria-hidden="true" className="size-4.5" />
            Add shop
          </Link>
        )}
      </div>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-[repeat(auto-fill,minmax(17rem,1fr))]">
        {draft && (
          <li>
            <ShopTile
              href={SHOP_PATHS.register}
              name={draft.name}
              place={`${finished} of ${REGISTER_STEPS.length} steps done`}
              status={null}
              label="Not finished"
              dot="bg-muted-foreground"
              note={UNFINISHED_STEPS[REGISTER_STEPS[finished].key].action}
            />
          </li>
        )}
        {sorted.map(({ uuid, name, area, city, status }) => (
          <li key={uuid}>
            <ShopTile href={`${SHOP_PATHS.shops}/${uuid}`} name={name} place={`${area}, ${city}`} status={status} {...SHOP_STATUS_TEXT[status]} />
          </li>
        ))}
      </ul>

      {!draft && <FloatingAddLink href={SHOP_PATHS.register} label="Add shop" />}
    </div>
  );
}
