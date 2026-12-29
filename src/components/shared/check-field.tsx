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
        <input
          id={id}
          type="checkbox"
          checked={isChecked}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-5.5 shrink-0 cursor-pointer accent-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
        <span>{children}</span>
      </label>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
