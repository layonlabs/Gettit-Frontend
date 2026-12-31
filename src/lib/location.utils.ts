import { mapsConfig } from '@/config/maps.config';
import { LOCATION_ERRORS } from '@/constants/shop.constants';
import type { AddressWords, ChangeSide, Coordinates, ShopAddress } from '@/types/shop.types';
import { joinFilled } from './common.utils';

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

export const showAddress = ({ addressLine1, addressLine2, area, city, pincode }: AddressWords) => joinFilled([addressLine1, addressLine2, area, `${city} ${pincode}`]);

const hasMoved = (from: Coordinates, to: Coordinates) => from.latitude !== to.latitude || from.longitude !== to.longitude;

export function compareAddresses(now: ShopAddress, next: ShopAddress): { now: ChangeSide; next: ChangeSide } {
  const isMoved = hasMoved(now, next);
  const toSide = (address: ShopAddress): ChangeSide => ({ value: showAddress(address), spot: isMoved ? address : undefined });
  return { now: toSide(now), next: toSide(next) };
}

const EARTH_METERS = 6_371_000;

const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

function metersBetween(from: Coordinates, to: Coordinates): number {
  const north = toRadians(to.latitude - from.latitude);
  const east = toRadians(to.longitude - from.longitude) * Math.cos(toRadians((from.latitude + to.latitude) / 2));
  return EARTH_METERS * Math.hypot(north, east);
}

export function showDistance(from: Coordinates, to: Coordinates): string {
  const meters = Math.max(1, Math.round(metersBetween(from, to)));
  return meters < 1000 ? `${meters} m` : `${(meters / 1000).toFixed(1)} km`;
}
