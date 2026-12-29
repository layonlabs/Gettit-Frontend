import { APILoadingStatus, useApiLoadingStatus } from '@vis.gl/react-google-maps';
import { useSyncExternalStore } from 'react';

let isKeyRefused = false;
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  (window as Window & { gm_authFailure?: () => void }).gm_authFailure = () => {
    isKeyRefused = true;
    listeners.forEach((notify) => notify());
  };
  return () => void listeners.delete(listener);
}

export function useMapFailure(): boolean {
  const status = useApiLoadingStatus();
  const wasRefused = useSyncExternalStore(
    subscribe,
    () => isKeyRefused,
    () => false,
  );
  return wasRefused || status === APILoadingStatus.FAILED;
}
