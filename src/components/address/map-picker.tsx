'use client';

import { APILoadingStatus, APIProvider, Map, useApiLoadingStatus } from '@vis.gl/react-google-maps';
import { LocateFixed, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FieldError } from '@/components/shared/field-error';
import { FieldLabel } from '@/components/shared/field-label';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { mapsConfig } from '@/config/maps.config';
import { BAD_REQUEST_STATUS } from '@/constants/app.constants';
import { ApiClientError } from '@/lib/api/fetcher';
import { mapsApi } from '@/lib/api/maps.api';
import { findMyLocation } from '@/lib/location.utils';
import type { AddressParts } from '@/types/address.types';
import type { Coordinates } from '@/types/shop.types';
import { PlaceSearch } from './place-search';

type MapPoint = { lat: number; lng: number };

interface MapPickerProps {
  error?: string;
  fallback: React.ReactNode;
  onOpen: () => void;
  onConfirm: (spot: Coordinates, address: Partial<AddressParts>) => void;
}

function MapPickerFields({ error, fallback, onOpen, onConfirm }: MapPickerProps) {
  const status = useApiLoadingStatus();
  const [spot, setSpot] = useState<MapPoint | null>(null);
  const [isFinding, setIsFinding] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);
  const [problem, setProblem] = useState('');
  const mapCard = useRef<HTMLDivElement>(null);
  const confirmButton = useRef<HTMLButtonElement>(null);
  const centre = useRef<MapPoint | null>(null);
  const shownError = problem || error;

  useEffect(() => {
    if (!spot) return;
    confirmButton.current?.focus({ preventScroll: true });
    mapCard.current?.scrollIntoView({ block: 'center' });
  }, [spot]);

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) return fallback;

  function openMap({ latitude, longitude }: Coordinates) {
    const at = { lat: latitude, lng: longitude };
    setProblem('');
    centre.current = at;
    setSpot(at);
    onOpen();
  }

  async function openAtMyLocation() {
    setProblem('');
    setIsFinding(true);
    try {
      openMap(await findMyLocation(Infinity));
    } catch (failure) {
      setProblem((failure as Error).message);
    } finally {
      setIsFinding(false);
    }
  }

  async function confirm() {
    if (!centre.current) return;
    const chosen = { latitude: centre.current.lat, longitude: centre.current.lng };
    setProblem('');
    setIsConfirming(true);
    try {
      onConfirm(chosen, (await mapsApi.findAddress(chosen)).address);
    } catch (failure) {
      if (failure instanceof ApiClientError && failure.status === BAD_REQUEST_STATUS) setProblem(failure.message);
      else onConfirm(chosen, {});
    } finally {
      setIsConfirming(false);
    }
  }

  return (
    <div>
      <FieldLabel htmlFor="location" isRequired>
        Shop location
      </FieldLabel>
      <PlaceSearch hasError={!!shownError} onFound={openMap} onProblem={setProblem} />
      <button
        type="button"
        disabled={isFinding}
        onClick={openAtMyLocation}
        className={`group mt-1 flex min-h-11 cursor-pointer items-center gap-2 rounded-md pr-2 font-medium focus-visible:outline-2 focus-visible:outline-ring disabled:opacity-60 ${spot || shownError ? '' : '-mb-2.5'}`}
      >
        {isFinding ? <Spinner className="size-5" /> : <LocateFixed aria-hidden="true" className="size-5" />}
        <span className="underline-offset-4 group-enabled:group-hover:underline">{isFinding ? 'Finding you…' : 'Use my current location'}</span>
      </button>

      {spot && (
        <div ref={mapCard} className="mt-2 overflow-hidden rounded-md border bg-card">
          <div className="relative h-72 bg-muted">
            <Map
              key={`${spot.lat},${spot.lng}`}
              defaultCenter={spot}
              defaultZoom={mapsConfig.zoom}
              disableDefaultUI
              zoomControl
              clickableIcons={false}
              gestureHandling="greedy"
              onCameraChanged={({ detail }) => {
                centre.current = detail.center;
              }}
            />
            <MapPin
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-full fill-scene-accent text-scene-ink"
            />
          </div>
          <div className="p-3.5">
            <p role="status" className="mb-3 font-medium">
              Move the map until the pin is on your shop&apos;s door.
            </p>
            <Button ref={confirmButton} isBusy={isConfirming} busyText="Getting the address…" onClick={confirm} className="w-full">
              Confirm this spot
            </Button>
          </div>
        </div>
      )}
      {shownError && <FieldError id="location-error">{shownError}</FieldError>}
    </div>
  );
}

export function MapPicker(props: MapPickerProps) {
  return (
    <APIProvider apiKey={mapsConfig.browserKey} language={mapsConfig.language} region={mapsConfig.region}>
      <MapPickerFields {...props} />
    </APIProvider>
  );
}
