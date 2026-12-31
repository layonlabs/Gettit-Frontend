'use client';

import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, type PointerEvent } from 'react';
import { FloatingCorner } from '@/constants/app.constants';
import { useFloatingCorner } from '@/hooks/use-floating-corner';

const DRAG_START_PX = 6;

const PLACES: Record<FloatingCorner, string> = {
  [FloatingCorner.TOP_LEFT]: 'top-20 left-4',
  [FloatingCorner.TOP_RIGHT]: 'top-20 right-4',
  [FloatingCorner.BOTTOM_LEFT]: 'bottom-[calc(4.75rem+env(safe-area-inset-bottom))] left-4',
  [FloatingCorner.BOTTOM_RIGHT]: 'bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4',
};

function findCorner(x: number, y: number): FloatingCorner {
  const isLeft = x < window.innerWidth / 2;
  if (y < window.innerHeight / 2) return isLeft ? FloatingCorner.TOP_LEFT : FloatingCorner.TOP_RIGHT;
  return isLeft ? FloatingCorner.BOTTOM_LEFT : FloatingCorner.BOTTOM_RIGHT;
}

export function FloatingAddLink({ href, label }: { href: string; label: string }) {
  const { corner, setCorner } = useFloatingCorner();
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const wasDragged = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLAnchorElement>) {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = { x: event.clientX, y: event.clientY };
    wasDragged.current = false;
  }

  function onPointerMove(event: PointerEvent) {
    if (!start.current) return;
    const x = event.clientX - start.current.x;
    const y = event.clientY - start.current.y;
    if (!wasDragged.current && Math.hypot(x, y) < DRAG_START_PX) return;
    wasDragged.current = true;
    setOffset({ x, y });
  }

  function onPointerUp({ clientX, clientY }: PointerEvent) {
    if (wasDragged.current) setCorner(findCorner(clientX, clientY));
    stopDragging();
  }

  function stopDragging() {
    start.current = null;
    setOffset(null);
  }

  return (
    <Link
      href={href}
      aria-label={label}
      draggable={false}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={stopDragging}
      onClick={(event) => {
        if (wasDragged.current) event.preventDefault();
        wasDragged.current = false;
      }}
      style={offset ? { transform: `translate(${offset.x}px, ${offset.y}px)` } : undefined}
      className={`fixed z-10 grid size-13 touch-none place-items-center rounded-full bg-primary text-primary-foreground shadow-lg select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring lg:hidden ${corner ? PLACES[corner] : 'invisible'}`}
    >
      <Plus aria-hidden="true" className="size-6" />
    </Link>
  );
}
