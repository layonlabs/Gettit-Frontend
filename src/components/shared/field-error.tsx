export function FieldError({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-balance text-destructive">
      <svg aria-hidden="true" viewBox="0 0 20 20" className="mr-1.5 inline size-4 -translate-y-px fill-destructive">
        <circle cx="10" cy="10" r="9" />
        <path d="M10 5.5v5.5M10 14.2v.1" className="stroke-destructive-foreground" strokeWidth="2" strokeLinecap="round" />
      </svg>
      {children}
    </p>
  );
}
