import type { LucideIcon } from 'lucide-react';
import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

interface TextFieldProps extends Omit<React.ComponentProps<'input'>, 'id' | 'prefix' | 'className'> {
  id: string;
  label: string;
  isLabelHidden?: boolean;
  isOptional?: boolean;
  prefix?: string;
  icon?: LucideIcon;
  action?: React.ReactNode;
  hint?: string;
  error?: string;
}

export function TextField({ id, label, isLabelHidden, isOptional, prefix, icon: Icon, action, hint, error, required, ...props }: TextFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div>
      <FieldLabel htmlFor={id} isHidden={isLabelHidden} isRequired={required} isOptional={isOptional}>
        {label}
      </FieldLabel>
      <div
        className={`flex h-12 items-center rounded-md border bg-card focus-within:border-ring focus-within:ring-2 focus-within:ring-ring ${error ? 'border-destructive ring-1 ring-destructive' : 'border-input'}`}
      >
        {prefix && <span className="border-r px-3.5">{prefix}</span>}
        {Icon && <Icon aria-hidden="true" className="ml-3.5 size-4.5 shrink-0 text-muted-foreground" />}
        <input
          id={id}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-base outline-none placeholder:text-muted-foreground"
          {...props}
        />
        {action}
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
