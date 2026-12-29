import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const SLIDE = { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' };
const LOWER_DELAY_MS = 150;

export function useKeyboardLift() {
  const sheet = useRef<HTMLDivElement>(null);
  const previousTop = useRef<number | null>(null);
  const lowerTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [isRaised, setIsRaised] = useState(false);

  function move(raise: boolean) {
    clearTimeout(lowerTimer.current);
    if (raise === isRaised || !sheet.current) return;
    previousTop.current = sheet.current.getBoundingClientRect().top;
    setIsRaised(raise);
  }

  useLayoutEffect(() => {
    const element = sheet.current;
    if (!element || previousTop.current === null) return;
    const field = element.querySelector('input');
    for (const target of [element, field]) target?.getAnimations().forEach((animation) => animation.cancel());

    const shift = previousTop.current - element.getBoundingClientRect().top;
    previousTop.current = null;
    if (!shift || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    element.animate([{ translate: `0 ${shift}px` }, { translate: '0 0' }], SLIDE);
    field?.animate([{ translate: `0 ${-shift}px` }, { translate: '0 0' }], SLIDE);
    field?.animate([{ opacity: 0.01 }, { opacity: 0.01, offset: 0.7 }, { opacity: 1 }], SLIDE.duration);
  }, [isRaised]);

  useEffect(() => () => clearTimeout(lowerTimer.current), []);

  return {
    sheet,
    isRaised,
    onFocus: (event: React.FocusEvent) => {
      if (event.target instanceof HTMLInputElement) move(true);
    },
    onBlur: () => {
      clearTimeout(lowerTimer.current);
      lowerTimer.current = setTimeout(() => {
        if (!sheet.current?.querySelector('input:focus')) move(false);
      }, LOWER_DELAY_MS);
    },
  };
}
