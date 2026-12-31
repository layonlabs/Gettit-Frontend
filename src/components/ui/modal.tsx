'use client';

import { Dialog } from '@base-ui/react/dialog';
import { X } from 'lucide-react';
import { useKeyboardInset } from '@/hooks/use-keyboard-inset';
import { Button } from './button';

const FADE = 'transition duration-200 motion-reduce:transition-none data-ending-style:opacity-0 data-starting-style:opacity-0';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  picture?: React.ReactNode;
  staysOnOutsideTap?: boolean;
  children: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, subtitle, picture, staysOnOutsideTap, children }: ModalProps) {
  const keyboardInset = useKeyboardInset();

  return (
    <Dialog.Root open={isOpen} disablePointerDismissal={staysOnOutsideTap} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className={`fixed inset-0 z-40 bg-overlay backdrop-blur-xs ${FADE}`} />
        <Dialog.Viewport
          className="fixed inset-0 z-40 flex items-end justify-center pt-6 sm:items-center sm:p-6"
          style={{ paddingBottom: keyboardInset || undefined }}
        >
          <Dialog.Popup
            className={`flex max-h-full w-full flex-col overflow-hidden rounded-t-2xl border-t bg-card text-card-foreground shadow-2xl outline-none sm:max-w-lg sm:rounded-md sm:border ${FADE} max-sm:data-ending-style:translate-y-full max-sm:data-starting-style:translate-y-full sm:data-ending-style:scale-97 sm:data-starting-style:scale-97`}
          >
            <div className="flex shrink-0 items-start gap-3 border-b py-3.5 pr-3 pl-5 sm:pl-6">
              <div className="min-w-0 flex-1 py-1">
                <Dialog.Title className="text-lg leading-snug font-semibold">{title}</Dialog.Title>
                {subtitle && <Dialog.Description className="truncate text-[15px] text-muted-foreground">{subtitle}</Dialog.Description>}
              </div>
              <Dialog.Close
                aria-label="Close"
                className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X aria-hidden="true" className="size-5" />
              </Dialog.Close>
            </div>
            {picture}
            {children}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function ModalBody({ children }: { children: React.ReactNode }) {
  return <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>;
}

interface ModalFooterProps {
  cancelText?: string;
  cancelBusyText?: string;
  isBusy?: boolean;
  onCancel: () => void;
  children: React.ReactNode;
}

export function ModalFooter({ cancelText = 'Cancel', cancelBusyText, isBusy, onCancel, children }: ModalFooterProps) {
  return (
    <div className="grid shrink-0 grid-cols-2 gap-3 border-t bg-muted px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex sm:justify-end sm:px-6 sm:pb-4 sm:[&>button]:h-11 sm:[&>button]:min-w-28">
      <Button
        variant="outline"
        className="bg-card max-sm:px-3!"
        isBusy={isBusy && !!cancelBusyText}
        busyText={cancelBusyText}
        disabled={isBusy}
        onClick={onCancel}
      >
        {cancelText}
      </Button>
      {children}
    </div>
  );
}
