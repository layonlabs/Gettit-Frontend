import { useMemo, useSyncExternalStore } from 'react';
import { getIndiaTime } from '@/lib/shop-hours.utils';
import type { IndiaTime } from '@/types/shop.types';

const REFRESH_MS = 30_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, REFRESH_MS);
  return () => clearInterval(timer);
}

function snapshot(): string {
  const { day, minutes } = getIndiaTime();
  return `${day}:${minutes}`;
}

export function useIndiaTime(): IndiaTime | null {
  const now = useSyncExternalStore(subscribe, snapshot, () => '');

  return useMemo(() => {
    if (!now) return null;
    const [day, minutes] = now.split(':').map(Number);
    return { day, minutes };
  }, [now]);
}
