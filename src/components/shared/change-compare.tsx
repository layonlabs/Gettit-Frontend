import { SpotMap } from '@/components/address/spot-map';
import type { ChangeSide } from '@/types/shop.types';

interface ChangeCompareProps {
  now: ChangeSide;
  next: ChangeSide;
  nextTitle: string;
  isLarge?: boolean;
}

export function ChangeCompare({ now, next, nextTitle, isLarge = false }: ChangeCompareProps) {
  const sides = [
    { title: 'Customers see now', ...now },
    { title: nextTitle, ...next },
  ];

  return (
    <dl className={`grid grid-cols-2 gap-4 ${isLarge ? 'lg:gap-6' : ''}`}>
      {sides.map(({ title, value, spot }) => (
        <div key={title} className="min-w-0">
          <dt className="text-sm text-muted-foreground">{title}</dt>
          <dd className={`mt-1.5 wrap-anywhere ${title === nextTitle ? 'font-semibold' : ''} ${isLarge && !spot ? 'text-lg leading-snug lg:text-xl' : ''}`}>
            {spot && (
              <SpotMap
                latitude={spot.latitude}
                longitude={spot.longitude}
                hasZoom={isLarge}
                className={`mb-2 overflow-hidden rounded-md font-normal ${isLarge ? 'h-36 sm:h-56' : 'h-32 sm:h-40'}`}
              />
            )}
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
