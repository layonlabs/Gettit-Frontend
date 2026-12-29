'use client';

import { APIProvider, Map } from '@vis.gl/react-google-maps';
import { MapPin } from 'lucide-react';
import { mapsConfig } from '@/config/maps.config';
import { useMapFailure } from '@/hooks/use-map-failure';
import type { Coordinates } from '@/types/shop.types';

function SpotMapView({ latitude, longitude }: Coordinates) {
  const hasFailed = useMapFailure();
  if (hasFailed) {
    return <p className="grid h-full place-items-center px-6 text-center text-muted-foreground">The map didn&apos;t load. Use the buttons below to see the spot.</p>;
  }

  return (
    <>
      <Map defaultCenter={{ lat: latitude, lng: longitude }} defaultZoom={mapsConfig.zoom} disableDefaultUI zoomControl clickableIcons={false} gestureHandling="none" />
      <MapPin aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 size-11 -translate-x-1/2 -translate-y-full fill-scene-accent text-scene-ink" />
    </>
  );
}

export function SpotMap({ latitude, longitude, className = '' }: Coordinates & { className?: string }) {
  return (
    <div className={`relative bg-muted ${className}`}>
      <APIProvider apiKey={mapsConfig.browserKey} language={mapsConfig.language} region={mapsConfig.region}>
        <SpotMapView latitude={latitude} longitude={longitude} />
      </APIProvider>
    </div>
  );
}
