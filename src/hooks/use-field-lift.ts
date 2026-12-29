import { useEffect, useRef } from 'react';

const KEYBOARD_DELAY_MS = 280;
const MIN_KEYBOARD_HEIGHT = 120;
const COMFORTABLE = { from: 0.08, to: 0.45, target: 0.35 };
const NOT_TYPED = ['checkbox', 'radio', 'file', 'button', 'submit'];

const isTypedField = (element: Element | null) => element instanceof HTMLInputElement && !NOT_TYPED.includes(element.type);

export function useFieldLift<T extends HTMLElement>() {
  const page = useRef<T>(null);

  useEffect(() => {
    const element = page.current;
    const screen = window.visualViewport;
    if (!element || !screen || !matchMedia('(pointer: coarse)').matches) return;
    let timer: ReturnType<typeof setTimeout>;

    const behavior = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');

    function lift(field: Element, keyboardHeight: number) {
      element!.style.paddingBottom = `${keyboardHeight}px`;
      const place = (field.getBoundingClientRect().top - screen!.offsetTop) / screen!.height;
      if (place >= COMFORTABLE.from && place <= COMFORTABLE.to) return;
      window.scrollBy({ top: (place - COMFORTABLE.target) * screen!.height, behavior: behavior() });
    }

    function lower() {
      const extra = parseFloat(element!.style.paddingBottom) || 0;
      if (!extra) return;
      const lowest = Math.max(0, document.documentElement.scrollHeight - extra - window.innerHeight);
      if (window.scrollY > lowest) window.scrollTo({ top: lowest, behavior: behavior() });
      timer = setTimeout(() => {
        element!.style.paddingBottom = '';
      }, KEYBOARD_DELAY_MS);
    }

    function settle() {
      clearTimeout(timer);
      if (screen!.scale > 1.01) return;
      const field = document.activeElement;
      const hidden = window.innerHeight - screen!.height;
      const keyboardHeight = hidden > MIN_KEYBOARD_HEIGHT ? hidden : 0;
      if (field && element!.contains(field) && isTypedField(field) && keyboardHeight) lift(field, keyboardHeight);
      else if (!keyboardHeight) lower();
    }

    function onFocusIn() {
      clearTimeout(timer);
      timer = setTimeout(settle, KEYBOARD_DELAY_MS);
    }

    element.addEventListener('focusin', onFocusIn);
    screen.addEventListener('resize', settle);
    return () => {
      clearTimeout(timer);
      element.removeEventListener('focusin', onFocusIn);
      screen.removeEventListener('resize', settle);
    };
  }, []);

  return page;
}
