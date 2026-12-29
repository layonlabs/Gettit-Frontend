import { useCallback, useState, useSyncExternalStore } from 'react';
import { FloatingCorner } from '@/constants/app.constants';

const STORAGE_KEY = 'gettit.floating-corner';
const DEFAULT_CORNER = FloatingCorner.BOTTOM_RIGHT;

const subscribe = () => () => {};

function readCorner(): FloatingCorner {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return Object.values(FloatingCorner).find((corner) => corner === saved) ?? DEFAULT_CORNER;
  } catch {
    return DEFAULT_CORNER;
  }
}

export function useFloatingCorner() {
  const saved = useSyncExternalStore(subscribe, readCorner, () => null);
  const [chosen, setChosen] = useState<FloatingCorner | null>(null);

  const setCorner = useCallback((corner: FloatingCorner) => {
    setChosen(corner);
    try {
      localStorage.setItem(STORAGE_KEY, corner);
    } catch {
      return;
    }
  }, []);

  return { corner: chosen ?? saved, setCorner };
}
