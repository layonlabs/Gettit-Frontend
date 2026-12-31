'use client';

import { Popover } from '@base-ui/react/popover';
import { Lock } from 'lucide-react';
import { FieldLabel } from './field-label';

export function LockedField({ label, value, reason }: { label: string; value: string; reason: string }) {
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="flex h-12 items-center rounded-md border bg-muted pl-3.5 text-muted-foreground">
        <span className="min-w-0 flex-1 truncate tabular-nums">{value}</span>
        <Popover.Root>
          <Popover.Trigger
            aria-label={`Why is the ${label.toLowerCase()} locked?`}
            className="grid size-11 cursor-pointer place-items-center rounded-md hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Lock aria-hidden="true" className="size-4.5" />
          </Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner side="top" align="end" sideOffset={6} collisionPadding={8} className="z-50">
              <Popover.Popup className="max-w-68 rounded-md bg-foreground px-3.5 py-2.5 text-[15px] text-background shadow-xl outline-none">
                <Popover.Description>{reason}</Popover.Description>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </div>
  );
}
