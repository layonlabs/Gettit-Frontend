import type { ButtonVariant } from '@/types/ui.types';
import { Spinner } from './spinner';

const BASE =
  'inline-flex cursor-pointer items-center justify-center rounded-md outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60';

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'h-12 px-6 bg-primary font-semibold text-primary-foreground transition-opacity hover:opacity-90',
  outline: 'h-12 px-6 border border-input font-semibold hover:bg-muted',
  danger: 'h-12 px-6 bg-destructive font-semibold text-destructive-foreground transition-opacity hover:opacity-90',
  link: 'min-h-11 px-2 font-medium text-foreground underline underline-offset-4',
};

export function buttonStyle(variant: ButtonVariant = 'primary', className = ''): string {
  return `${BASE} ${VARIANTS[variant]} ${className}`;
}

interface ButtonProps extends React.ComponentProps<'button'> {
  variant?: ButtonVariant;
  isBusy?: boolean;
  busyText?: string;
}

export function Button({ variant, isBusy = false, busyText, type = 'button', disabled, className, children, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      disabled={isBusy || disabled}
      aria-busy={isBusy}
      onMouseDown={type === 'submit' ? (event) => event.preventDefault() : undefined}
      className={buttonStyle(variant, className)}
      {...props}
    >
      {isBusy && <Spinner className="mr-2 size-4.5" />}
      {isBusy && busyText ? busyText : children}
    </button>
  );
}
