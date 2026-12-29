import type { LucideIcon } from 'lucide-react';
import { fieldBox, FOCUS_WITHIN } from '@/components/ui/field-styles';
import { FieldFrame, fieldProps } from './field-frame';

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
  return (
    <FieldFrame id={id} label={label} isLabelHidden={isLabelHidden} isOptional={isOptional} hint={hint} error={error} required={required}>
      <div className={`${fieldBox(!!error)} ${FOCUS_WITHIN}`}>
        {prefix && <span className="border-r px-3.5">{prefix}</span>}
        {Icon && <Icon aria-hidden="true" className="ml-3.5 size-4.5 shrink-0 text-muted-foreground" />}
        <input
          {...fieldProps({ id, hint, error, required })}
          className="h-full min-w-0 flex-1 bg-transparent px-3.5 text-base outline-none placeholder:text-muted-foreground"
          {...props}
        />
        {action}
      </div>
    </FieldFrame>
  );
}
