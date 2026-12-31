import { Dialog } from '@base-ui/react/dialog';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import Image from 'next/image';

const ROUND =
  'absolute grid size-11 cursor-pointer place-items-center rounded-full bg-scene-ink text-scene-paper outline-offset-2 focus-visible:outline-2 focus-visible:outline-scene-paper';

interface PhotoViewerProps {
  label: string;
  urls: string[];
  openAt: number | null;
  onChange: (openAt: number | null) => void;
}

export function PhotoViewer({ label, urls, openAt, onChange }: PhotoViewerProps) {
  const url = openAt === null ? undefined : urls.at(openAt);
  const move = (step: number) => onChange(((openAt ?? 0) + step + urls.length) % urls.length);

  function onKeyDown({ key }: React.KeyboardEvent) {
    if (urls.length < 2) return;
    if (key === 'ArrowLeft') move(-1);
    if (key === 'ArrowRight') move(1);
  }

  return (
    <Dialog.Root open={!!url} onOpenChange={(isOpen) => !isOpen && onChange(null)}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scene-ink/90" />
        <Dialog.Popup onKeyDown={onKeyDown} className="fixed inset-0 z-40 grid place-items-center outline-none" onClick={(event) => event.target === event.currentTarget && onChange(null)}>
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          {url && <Image key={url} src={url} alt={label} width={1600} height={1200} unoptimized className="h-auto max-h-[82dvh] w-auto max-w-[94vw] rounded-md object-contain" />}
          <Dialog.Close aria-label="Close" className={`${ROUND} top-3 right-3`}>
            <X aria-hidden="true" className="size-6" />
          </Dialog.Close>
          {urls.length > 1 && openAt !== null && (
            <>
              <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${ROUND} bottom-4 left-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2`}>
                <ChevronLeft aria-hidden="true" className="size-6" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${ROUND} right-4 bottom-4 sm:top-1/2 sm:bottom-auto sm:-translate-y-1/2`}>
                <ChevronRight aria-hidden="true" className="size-6" />
              </button>
              <p aria-live="polite" className="absolute bottom-6 rounded-full bg-scene-ink px-3 py-0.5 text-[15px] text-scene-paper">
                {openAt + 1} of {urls.length}
              </p>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
