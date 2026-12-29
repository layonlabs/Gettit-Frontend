import { FieldFrame, fieldProps } from './field-frame';

interface TextAreaFieldProps extends Omit<React.ComponentProps<'textarea'>, 'id' | 'className'> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

export function TextAreaField({ id, label, hint, error, required, ...props }: TextAreaFieldProps) {
  return (
    <FieldFrame id={id} label={label} hint={hint} error={error} required={required}>
      <textarea
        {...fieldProps({ id, hint, error, required })}
        rows={4}
        className={`block w-full resize-y rounded-md border bg-card px-3.5 py-3 text-base outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring ${error ? 'border-destructive ring-1 ring-destructive' : 'border-input'}`}
        {...props}
      />
    </FieldFrame>
  );
}
