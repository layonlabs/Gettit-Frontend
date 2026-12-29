'use client';

import { Autocomplete } from '@base-ui/react/autocomplete';
import { MapPin, Search } from 'lucide-react';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { fieldBox, FOCUS_WITHIN, OPTION, POPUP } from '@/components/ui/field-styles';
import { Spinner } from '@/components/ui/spinner';
import { mapsConfig } from '@/config/maps.config';
import { mapsApi } from '@/lib/api/maps.api';
import type { FoundPlace } from '@/types/maps.types';
import type { Coordinates } from '@/types/shop.types';

interface PlaceSearchProps {
  hasError: boolean;
  onFound: (spot: Coordinates) => void;
  onProblem: (message: string) => void;
}

type SearchStatus = 'idle' | 'searching' | 'none' | 'opening';

function newSessionToken(): string {
  return Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');
}

export function PlaceSearch({ hasError, onFound, onProblem }: PlaceSearchProps) {
  const [text, setText] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [status, setStatus] = useState<SearchStatus>('idle');
  const [places, setPlaces] = useState<FoundPlace[]>([]);
  const box = useRef<HTMLDivElement>(null);
  const sessionToken = useRef('');
  const showProblem = useEffectEvent(onProblem);

  useEffect(() => {
    const query = text.trim();
    if (!isSearching || query.length < mapsConfig.search.minLetters) return;
    let isCurrent = true;
    const timer = setTimeout(() => {
      sessionToken.current ||= newSessionToken();
      mapsApi.search(query, sessionToken.current).then(
        (found) => {
          if (!isCurrent) return;
          showProblem('');
          setPlaces(found.places);
          setStatus(found.places.length ? 'idle' : 'none');
        },
        (failure: Error) => {
          if (!isCurrent) return;
          setPlaces([]);
          setStatus('idle');
          showProblem(failure.message);
        },
      );
    }, mapsConfig.search.waitMs);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [text, isSearching]);

  async function choose({ placeId }: FoundPlace) {
    const token = sessionToken.current;
    sessionToken.current = '';
    setIsSearching(false);
    setPlaces([]);
    setStatus('opening');
    try {
      onFound(await mapsApi.findPlace(placeId, token));
    } catch (failure) {
      onProblem((failure as Error).message);
    } finally {
      setStatus((current) => (current === 'opening' ? 'idle' : current));
    }
  }

  const isFieldBusy = status === 'opening' || (status === 'searching' && places.length > 0);
  const message = places.length ? '' : { idle: '', opening: '', searching: 'Searching…', none: 'No places found. Try a nearby street or area.' }[status];

  return (
    <Autocomplete.Root
      items={places}
      filter={null}
      value={text}
      itemToStringValue={(place: FoundPlace) => place.name}
      onValueChange={(value, { reason }) => {
        setText(value);
        if (reason === 'item-press') return;
        setIsSearching(true);
        const isLongEnough = value.trim().length >= mapsConfig.search.minLetters;
        setStatus(isLongEnough ? 'searching' : 'idle');
        if (!isLongEnough) setPlaces([]);
      }}
    >
      <div ref={box} className={`${fieldBox(hasError)} ${FOCUS_WITHIN}`}>
        <span className="ml-3.5 flex shrink-0 text-muted-foreground">
          {isFieldBusy ? <Spinner /> : <Search aria-hidden="true" className="size-4.5" />}
        </span>
        <Autocomplete.Input
          id="location"
          maxLength={mapsConfig.search.maxLetters}
          aria-label="Search for your shop, street or area"
          aria-invalid={hasError}
          aria-describedby={hasError ? 'location-error' : undefined}
          placeholder="Search shop, street or area"
          className="h-full min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-muted-foreground"
        />
      </div>
      <Autocomplete.Portal>
        <Autocomplete.Positioner anchor={box} sideOffset={6} className={`z-50 ${message ? '' : 'data-empty:hidden'}`}>
          <Autocomplete.Popup className={POPUP}>
            <Autocomplete.Status>
              {message && (
                <span className="flex min-h-28 flex-col items-center justify-center gap-2.5 px-3 text-center text-sm text-balance text-muted-foreground">
                  {status === 'searching' && <Spinner className="size-7 text-foreground" />}
                  {message}
                </span>
              )}
            </Autocomplete.Status>
            <Autocomplete.List>
              {(place: FoundPlace) => (
                <Autocomplete.Item key={place.placeId} value={place} onClick={() => void choose(place)} className={OPTION}>
                  <MapPin aria-hidden="true" className="size-4.5 shrink-0 text-muted-foreground" />
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{place.name}</span>
                    <span className="block truncate text-sm text-muted-foreground">{place.address}</span>
                  </span>
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
            <p translate="no" className="px-3 pt-1.5 pb-1 text-right text-xs text-muted-foreground">
              Google Maps
            </p>
          </Autocomplete.Popup>
        </Autocomplete.Positioner>
      </Autocomplete.Portal>
    </Autocomplete.Root>
  );
}
