import { mapsConfig } from '@/config/maps.config';
import { LOCATION_ERRORS } from '@/constants/shop.constants';
import type { Coordinates } from '@/types/shop.types';

export function findMyLocation(maxAccuracyMeters = mapsConfig.myLocation.maxAccuracyMeters): Promise<Coordinates> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject(new Error(LOCATION_ERRORS.notFound));
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (coords.accuracy > maxAccuracyMeters) reject(new Error(LOCATION_ERRORS.notFound));
        else resolve({ latitude: coords.latitude, longitude: coords.longitude });
      },
      ({ code, PERMISSION_DENIED }) => reject(new Error(code === PERMISSION_DENIED ? LOCATION_ERRORS.blocked : LOCATION_ERRORS.notFound)),
      { enableHighAccuracy: true, timeout: mapsConfig.myLocation.timeoutMs },
    );
  });
}

export const googleMapsLink = ({ latitude, longitude }: Coordinates) => `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;

export const streetViewLink = ({ latitude, longitude }: Coordinates) => `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${latitude},${longitude}`;
