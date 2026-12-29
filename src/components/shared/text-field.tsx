import { FieldError } from './field-error';

interface TextFieldProps extends Omit<React.ComponentProps<'input'>, 'id' | 'prefix' | 'className'> {
  id: string;
  label: string;
  isLabelHidden?: boolean;
  isOptional?: boolean;
  prefix?: string;
  error?: string;
}

export function TextField({ id, label, isLabelHidden, isOptional, prefix, error, required, ...props }: TextFieldProps) {
  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className={isLabelHidden ? 'sr-only' : 'mb-1.5 block text-sm font-medium'}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-destructive">
            {' '}
            *
          </span>
        )}
        {isOptional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      <div
        className={`flex h-12 items-center rounded-md border bg-card focus-within:border-ring focus-within:ring-2 focus-within:ring-ring ${error ? 'border-destructive ring-1 ring-destructive' : 'border-input'}`}
      >
        {prefix && <span className="border-r px-3.5">{prefix}</span>}
        <input
          id={id}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-base outline-none placeholder:text-muted-foreground"
          {...props}
        />
      </div>
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}
