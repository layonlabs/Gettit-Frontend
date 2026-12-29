export const POPUP =
  'max-h-[min(20rem,var(--available-height))] w-[var(--anchor-width)] min-w-44 max-w-[var(--available-width)] overflow-y-auto overscroll-contain rounded-md border bg-card p-1.5 text-card-foreground shadow-xl outline-none';

export const OPTION = 'flex min-h-11 cursor-pointer items-center gap-2 rounded-sm px-3 py-1.5 outline-none select-none data-highlighted:bg-muted data-selected:font-semibold';

export function fieldBox(hasError: boolean): string {
  return `flex h-12 w-full items-center rounded-md border bg-card text-base ${hasError ? 'border-destructive ring-1 ring-destructive' : 'border-input'}`;
}

export const FOCUS_WITHIN = 'focus-within:border-ring focus-within:ring-2 focus-within:ring-ring';
