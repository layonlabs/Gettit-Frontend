'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { LucideIcon } from 'lucide-react';

const GAP = 6;
const EDGE = 8;

export interface MenuAction {
  label: string;
  icon: LucideIcon;
  isDanger?: boolean;
  confirm?: { question: string; yes: string; no: string };
  onSelect: () => void;
}

interface ActionMenuProps {
  anchor: HTMLElement;
  label: string;
  header?: React.ReactNode;
  align?: 'left' | 'right';
  actions: MenuAction[];
  onClose: () => void;
}

const ITEM = 'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-sm px-3 text-left hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring';
const CHOICE = 'h-11 flex-1 cursor-pointer rounded-md border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';

export function ActionMenu({ anchor, label, header, align = 'left', actions, onClose }: ActionMenuProps) {
  const menu = useRef<HTMLDivElement>(null);
  const [asking, setAsking] = useState<MenuAction | null>(null);

  useLayoutEffect(() => {
    const box = menu.current;
    if (!box) return;
    const spot = anchor.getBoundingClientRect();
    const below = spot.bottom + GAP;
    const top = below + box.offsetHeight > window.innerHeight - EDGE ? spot.top - GAP - box.offsetHeight : below;
    box.style.top = `${Math.max(EDGE, top)}px`;
    const left = align === 'right' ? spot.right - box.offsetWidth : spot.left;
    box.style.left = `${Math.max(EDGE, Math.min(left, window.innerWidth - box.offsetWidth - EDGE))}px`;
    box.querySelector('button')?.focus({ preventScroll: true });
  }, [anchor, align, asking]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      onClose();
      anchor.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!menu.current?.contains(target) && !anchor.contains(target)) onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('scroll', onClose, { passive: true });
    window.addEventListener('resize', onClose);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('scroll', onClose);
      window.removeEventListener('resize', onClose);
    };
  }, [anchor, onClose]);

  function select(action: MenuAction) {
    onClose();
    anchor.focus({ preventScroll: true });
    action.onSelect();
  }

  return (
    <div ref={menu} role="group" aria-label={label} className="fixed z-50 w-max max-w-62 min-w-44 rounded-md border bg-card p-1.5 text-card-foreground shadow-xl">
      {header && <div className="mb-1.5 border-b px-3 pt-1.5 pb-3">{header}</div>}
      {asking?.confirm ? (
        <div className="w-56 p-2">
          <p className="mb-3 font-semibold">{asking.confirm.question}</p>
          <div className="flex gap-2">
            <button type="button" onClick={onClose} className={`${CHOICE} border-input hover:bg-muted`}>
              {asking.confirm.no}
            </button>
            <button type="button" onClick={() => select(asking)} className={`${CHOICE} border-destructive bg-destructive text-destructive-foreground`}>
              {asking.confirm.yes}
            </button>
          </div>
        </div>
      ) : (
        actions.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={() => (action.confirm ? setAsking(action) : select(action))}
            className={`${ITEM} ${action.isDanger ? 'text-destructive' : ''}`}
          >
            <action.icon aria-hidden="true" className="size-4.5 shrink-0" />
            {action.label}
          </button>
        ))
      )}
    </div>
  );
}
