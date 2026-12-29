import { Check } from 'lucide-react';
import { FieldError } from './field-error';

interface CheckFieldProps {
  id: string;
  isChecked: boolean;
  error?: string;
  onChange: (isChecked: boolean) => void;
  children: React.ReactNode;
}

export function CheckField({ id, isChecked, error, onChange, children }: CheckFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 py-2.5">
        <span className="relative mt-0.5 size-5.5 shrink-0">
          <input
            id={id}
            type="checkbox"
            checked={isChecked}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            onChange={(event) => onChange(event.target.checked)}
            className={`peer size-full cursor-pointer appearance-none rounded-lg border bg-card transition-colors checked:border-primary checked:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${error ? 'border-destructive ring-1 ring-destructive' : 'border-input hover:border-primary'}`}
          />
          <Check aria-hidden="true" strokeWidth={3} className="pointer-events-none absolute inset-0 m-auto size-4 text-primary-foreground opacity-0 transition-opacity peer-checked:opacity-100" />
        </span>
        <span>{children}</span>
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
