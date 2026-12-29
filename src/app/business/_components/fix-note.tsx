import { TriangleAlert } from 'lucide-react';

interface FixNoteProps {
  reason: string;
  className?: string;
}

export function FixNote({ reason, className = '' }: FixNoteProps) {
  return (
    <div className={`flex gap-3 rounded-md bg-muted px-4 py-3.5 ${className}`}>
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-destructive" />
      <div className="min-w-0">
        <h2 className="font-semibold">What to fix</h2>
        <p className="wrap-anywhere">{reason}</p>
      </div>
    </div>
  );
}
