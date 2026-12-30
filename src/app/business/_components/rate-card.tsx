import { RATE_CARD } from '@/data/shop-products.data';
import { ShopLetter } from './shop-letter';

export function RateCard({ name }: { name: string }) {
  return (
    <div className="grid w-full place-items-center p-5 pb-0 sm:p-8 sm:pl-0 lg:p-10 lg:pl-0">
      <div className="w-full max-w-85 rounded-md bg-card px-5 text-card-foreground shadow-2xl">
        <div className="flex items-center gap-2.5 py-4">
          <ShopLetter name={name} />
          <div className="min-w-0">
            <p className="truncate font-semibold">{name}</p>
            <p className="text-sm text-muted-foreground">What customers will see</p>
          </div>
        </div>
        <ul>
          {RATE_CARD.map(({ title, text }, index) => (
            <li key={title} className={`flex justify-between gap-3 border-t py-3 ${index > 0 ? 'max-sm:hidden' : ''}`}>
              <span>
                <span className="block text-[15px] font-semibold">{title}</span>
                <span className="block text-[13px] text-muted-foreground">{text}</span>
              </span>
              <span aria-hidden="true" className="font-semibold text-muted-foreground">
                ₹ –
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
