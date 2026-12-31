'use client';

import { APIProvider, Map } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { mapsConfig } from '@/config/maps.config';
import { useMapFailure } from '@/hooks/use-map-failure';
import type { Coordinates } from '@/types/shop.types';

interface SpotMapViewProps extends Coordinates {
  hasZoom?: boolean;
}

function SpotMapView({ latitude, longitude, hasZoom = true }: SpotMapViewProps) {
  const hasFailed = useMapFailure();
  if (hasFailed) {
    return <p className="grid h-full place-items-center px-6 text-center text-muted-foreground">The map didn&apos;t load.</p>;
  }

  return (
    <>
      <Map
        defaultCenter={{ lat: latitude, lng: longitude }}
        defaultZoom={mapsConfig.zoom}
        disableDefaultUI
        zoomControl={hasZoom}
        clickableIcons={false}
        gestureHandling="none"
      />
      <MapPin
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-full fill-scene-accent text-scene-ink"
      />
    </>
  );
}

interface SpotMapProps extends SpotMapViewProps {
  className?: string;
}

export function SpotMap({ className = '', ...view }: SpotMapProps) {
  return (
    <div className={`relative bg-muted ${className}`}>
      <APIProvider apiKey={mapsConfig.browserKey} language={mapsConfig.language} region={mapsConfig.region}>
        <SpotMapView {...view} />
      </APIProvider>
    </div>
  );
}
