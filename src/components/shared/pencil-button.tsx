import type { LucideIcon } from 'lucide-react';
import { Spinner } from '@/components/ui/spinner';

interface PencilButtonProps extends Pick<React.ComponentProps<'button'>, 'onClick' | 'disabled' | 'className'> {
  label: string;
  icon: LucideIcon;
  isOpen?: boolean;
  isBusy?: boolean;
  isOnPhoto?: boolean;
}

const ON_PHOTO = 'absolute border-3 bg-primary text-primary-foreground';
const BESIDE_TEXT = 'relative shrink-0 border bg-card text-card-foreground hover:bg-muted';

export function PencilButton({ label, icon: Icon, isOpen, isBusy = false, isOnPhoto = false, disabled, className = '', onClick }: PencilButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-expanded={isOpen}
      aria-busy={isBusy}
      disabled={isBusy || disabled}
      onClick={onClick}
      className={`grid size-9 cursor-pointer place-items-center rounded-full outline-offset-2 before:absolute before:-inset-2 focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default ${isOnPhoto ? ON_PHOTO : BESIDE_TEXT} ${className}`}
    >
      {isBusy ? <Spinner className="size-4" /> : <Icon aria-hidden="true" className="size-4" />}
    </button>
  );
}
