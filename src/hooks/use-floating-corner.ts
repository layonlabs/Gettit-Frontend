import { useCallback, useState, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'gettit.floating-corner';
const CORNERS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
const DEFAULT_CORNER = 'bottom-right';

export type FloatingCorner = (typeof CORNERS)[number];

const subscribe = () => () => {};

function readCorner(): FloatingCorner {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return CORNERS.find((corner) => corner === saved) ?? DEFAULT_CORNER;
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
