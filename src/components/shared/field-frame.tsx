import type { FieldState } from '@/types/ui.types';
import { FieldError } from './field-error';
import { FieldLabel } from './field-label';

interface FieldFrameProps extends FieldState {
  label: string;
  isLabelHidden?: boolean;
  isOptional?: boolean;
  children: React.ReactNode;
}

const errorId = (id: string) => `${id}-error`;
const hintId = (id: string) => `${id}-hint`;

export function fieldProps({ id, hint, error, required }: FieldState) {
  return {
    id,
    'aria-required': required,
    'aria-invalid': !!error,
    'aria-describedby': error ? errorId(id) : hint ? hintId(id) : undefined,
  };
}

export function FieldFrame({ id, label, isLabelHidden, isOptional, hint, error, required, children }: FieldFrameProps) {
  return (
    <div>
      <FieldLabel htmlFor={id} isHidden={isLabelHidden} isRequired={required} isOptional={isOptional}>
        {label}
      </FieldLabel>
      {children}
      {error && <FieldError id={errorId(id)}>{error}</FieldError>}
      {hint && !error && (
        <p id={hintId(id)} className="mt-1.5 text-sm text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
