'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { FieldLabel } from '@/components/shared/field-label';
import { Button } from '@/components/ui/button';
import { Modal, ModalBody, ModalFooter } from '@/components/ui/modal';
import { appConfig } from '@/config/app.config';
import { fitPhoto } from '@/lib/photo.utils';
import type { PhotoPlace, PhotoSize } from '@/types/photo.types';

const PLACE_SIDE = appConfig.uploads.profilePhoto.placeSide;
const KEY_STEP = 8;
const KEY_MOVES: Record<string, [number, number]> = { ArrowLeft: [-KEY_STEP, 0], ArrowRight: [KEY_STEP, 0], ArrowUp: [0, -KEY_STEP], ArrowDown: [0, KEY_STEP] };

interface PlacePhotoModalProps {
  url: string;
  isBusy: boolean;
  onClose: () => void;
  onUse: (place: PhotoPlace) => void;
}

export function PlacePhotoModal({ url, isBusy, onClose, onUse }: PlacePhotoModalProps) {
  const [size, setSize] = useState<PhotoSize | null>(null);
  const [zoom, setZoom] = useState(1);
  const [spot, setSpot] = useState({ x: 0, y: 0 });
  const grab = useRef<{ x: number; y: number } | null>(null);
  const shown = size && fitPhoto(size, { zoom, ...spot }, PLACE_SIDE);

  function move(x: number, y: number) {
    if (!size || isBusy) return;
    const next = fitPhoto(size, { zoom, x, y }, PLACE_SIDE);
    setSpot({ x: next.x, y: next.y });
  }

  function changeZoom(next: number) {
    setZoom(next);
    if (shown) setSpot({ x: (shown.x * next) / zoom, y: (shown.y * next) / zoom });
  }

  return (
    <Modal isOpen onClose={() => !isBusy && onClose()} title="Place your photo" subtitle="Move it so your face is in the circle." staysOnOutsideTap>
      <ModalBody>
        <div
          role="group"
          tabIndex={0}
          aria-label="Your photo. Use the arrow keys to move it."
          style={{ width: PLACE_SIDE, height: PLACE_SIDE }}
          className="relative mx-auto cursor-grab touch-none overflow-hidden rounded-md bg-muted outline-offset-2 select-none focus-visible:outline-2 focus-visible:outline-ring active:cursor-grabbing"
          onPointerDown={(event) => {
            if (!shown) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            grab.current = { x: event.clientX - shown.x, y: event.clientY - shown.y };
          }}
          onPointerMove={({ clientX, clientY }) => grab.current && move(clientX - grab.current.x, clientY - grab.current.y)}
          onPointerUp={() => (grab.current = null)}
          onPointerCancel={() => (grab.current = null)}
          onKeyDown={(event) => {
            const step = KEY_MOVES[event.key];
            if (!step || !shown) return;
            event.preventDefault();
            move(shown.x + step[0], shown.y + step[1]);
          }}
        >
          <Image
            src={url}
            alt=""
            width={PLACE_SIDE}
            height={PLACE_SIDE}
            unoptimized
            draggable={false}
            onLoad={({ currentTarget }) => setSize({ width: currentTarget.naturalWidth, height: currentTarget.naturalHeight })}
            style={
              shown
                ? { width: shown.width, height: shown.height, transform: `translate(calc(-50% + ${shown.x}px), calc(-50% + ${shown.y}px))` }
                : { opacity: 0 }
            }
            className="pointer-events-none absolute top-1/2 left-1/2 max-w-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2 border-scene-paper shadow-[0_0_0_9rem_var(--overlay)]"
          />
        </div>
        <div className="mt-4">
          <FieldLabel htmlFor="photo-zoom">Zoom</FieldLabel>
          <input
            id="photo-zoom"
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={zoom}
            disabled={!size || isBusy}
            onChange={(event) => changeZoom(Number(event.target.value))}
            className="block h-11 w-full cursor-pointer accent-primary"
          />
        </div>
      </ModalBody>
      <ModalFooter isBusy={isBusy} onCancel={onClose}>
        <Button disabled={!size} isBusy={isBusy} busyText="Saving…" onClick={() => shown && onUse({ zoom, x: shown.x, y: shown.y })}>
          Use photo
        </Button>
      </ModalFooter>
    </Modal>
  );
}
