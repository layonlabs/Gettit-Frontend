import { useEffect, useRef, useState } from 'react';

export function useLeaveGuard(hasChanges: boolean) {
  const [link, setLink] = useState<HTMLAnchorElement | null>(null);
  const isLeaving = useRef(false);

  useEffect(() => {
    if (!hasChanges) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    const stop = (event: MouseEvent) => {
      const clicked = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
      if (!clicked || isLeaving.current || clicked.target === '_blank' || clicked.ariaCurrent === 'page') return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      event.stopPropagation();
      setLink(clicked);
    };
    window.addEventListener('beforeunload', warn);
    window.addEventListener('click', stop, true);
    return () => {
      window.removeEventListener('beforeunload', warn);
      window.removeEventListener('click', stop, true);
    };
  }, [hasChanges]);

  function leave() {
    isLeaving.current = true;
    link?.click();
    isLeaving.current = false;
    setLink(null);
  }

  return { isAsking: !!link, stay: () => setLink(null), leave };
}
