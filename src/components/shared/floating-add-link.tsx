'use client';

import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useRef, useState, type PointerEvent } from 'react';
import { useFloatingCorner, type FloatingCorner } from '@/hooks/use-floating-corner';

const DRAG_START_PX = 6;

const PLACES: Record<FloatingCorner, string> = {
  'top-left': 'top-20 left-4',
  'top-right': 'top-20 right-4',
  'bottom-left': 'bottom-5 left-4',
  'bottom-right': 'bottom-5 right-4',
};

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
    if (wasDragged.current) setCorner(`${clientY < window.innerHeight / 2 ? 'top' : 'bottom'}-${clientX < window.innerWidth / 2 ? 'left' : 'right'}`);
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
