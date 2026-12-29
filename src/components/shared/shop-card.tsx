'use client';

import { Clock, MapPin, Store } from 'lucide-react';
import Image from 'next/image';
import { useIndiaTime } from '@/hooks/use-india-time';
import { isOpenAt, showDays, showTime } from '@/lib/shop-hours.utils';
import type { ShopCardDetails, ShopPhoto } from '@/types/shop.types';

const AWNING_STRIPES = 11;

function joinFilled(parts: (string | null)[]): string {
  return parts
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(', ');
}

interface ShopCardProps {
  shop: ShopCardDetails;
  photos?: ShopPhoto[];
  areHoursChosen?: boolean;
}

export function ShopCard({ shop, photos = [], areHoursChosen = true }: ShopCardProps) {
  const now = useIndiaTime();
  const isOpen = !!now && isOpenAt(shop, now);
  const name = shop.name.trim();
  const area = joinFilled([shop.area, shop.city]);
  const address = joinFilled([shop.addressLine1, shop.addressLine2, shop.area, shop.city, shop.pincode]);

  return (
    <div className="w-full max-w-95 overflow-hidden rounded-md border bg-card text-card-foreground shadow-lg">
      <div className="relative h-46 bg-muted">
        {photos.length > 0 ? (
          <>
            <Image src={photos[0].url} alt="Shop front" fill unoptimized className="object-cover" />
            {photos.length > 1 && (
              <span className="absolute right-2.5 bottom-2.5 rounded-full bg-scene-ink px-2.5 py-0.5 text-[13px] text-scene-paper">{photos.length} photos</span>
            )}
          </>
        ) : (
          <div className="flex h-full flex-col">
            <div className="h-4 bg-scene-ink" />
            <div aria-hidden="true" className="flex">
              {Array.from({ length: AWNING_STRIPES }, (_, index) => (
                <span key={index} className={`h-6.5 flex-1 rounded-b-full ${index % 2 ? 'bg-scene-paper' : 'bg-scene-accent'}`} />
              ))}
            </div>
            <Store aria-hidden="true" strokeWidth={1.5} className="m-auto size-12 text-muted-foreground" />
          </div>
        )}
      </div>

      <div className="px-5 pt-4 pb-5">
        <p className={`text-xl leading-tight font-semibold wrap-anywhere ${name ? '' : 'text-muted-foreground'}`}>{name || 'Your shop name'}</p>
        <p className="mt-0.5 text-[15px] wrap-anywhere text-muted-foreground">{area || 'Area and city'}</p>
        <div className="mt-4 grid grid-cols-[auto_1fr] gap-x-2.5 gap-y-2 text-[15px]">
          <Clock aria-hidden="true" className="mt-0.5 size-4.5 text-muted-foreground" />
          {areHoursChosen ? (
            <p>
              {now && <span className={isOpen ? 'font-semibold text-success' : 'font-semibold'}>{isOpen ? 'Open now' : 'Closed now'}, </span>}
              {showTime(shop.opensAt)} to {showTime(shop.closesAt)}
              {shop.closedDays.length > 0 && <span className="block">Closed on {showDays(shop.closedDays)}</span>}
            </p>
          ) : (
            <p className="text-muted-foreground">Your opening hours</p>
          )}
          <MapPin aria-hidden="true" className="mt-0.5 size-4.5 text-muted-foreground" />
          <p className={`wrap-anywhere ${address ? '' : 'text-muted-foreground'}`}>{address || 'Your address'}</p>
        </div>
      </div>
    </div>
  );
}
