import { SetupState, type ShopStatus } from '@/constants/shop.constants';
import { SETUP_STATE_TEXT, SHOP_SETUP } from '@/data/shops.data';

export function SetupList({ status }: { status: ShopStatus }) {
  const doneCount = SHOP_SETUP.filter(({ states }) => states[status] === SetupState.DONE).length;

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <h2 className="text-lg font-semibold">Before customers can order</h2>
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="flex gap-1">
            {SHOP_SETUP.map(({ title }, index) => (
              <span key={title} className={`h-1.5 w-8 rounded-full ${index < doneCount ? 'bg-success' : 'bg-input/40'}`} />
            ))}
          </span>
          <p className="text-sm font-medium">
            {doneCount} of {SHOP_SETUP.length} done
          </p>
        </div>
      </div>

      <ol className="mt-3 grid gap-3 lg:mt-4 min-[90rem]:grid-cols-3 min-[90rem]:gap-6">
        {SHOP_SETUP.map(({ title, text, icon: Icon, states }) => {
          const { label, pill, icon: StateIcon } = SETUP_STATE_TEXT[states[status]];
          return (
            <li key={title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 rounded-md bg-card p-4 text-card-foreground shadow-sm lg:px-6 lg:py-5">
              <span className="grid size-11 place-items-center rounded-md bg-secondary text-secondary-foreground">
                <Icon aria-hidden="true" className="size-5.5" />
              </span>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                  <h3 className="font-semibold">{title}</h3>
                  <p className={`flex h-7 items-center gap-1.5 rounded-full px-2.5 text-sm max-[22.5rem]:px-2 font-semibold whitespace-nowrap ${pill}`}>
                    <StateIcon aria-hidden="true" className="size-4 max-[22.5rem]:hidden" />
                    {label}
                  </p>
                </div>
                <p className="mt-1 text-[15px] text-muted-foreground">{text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
